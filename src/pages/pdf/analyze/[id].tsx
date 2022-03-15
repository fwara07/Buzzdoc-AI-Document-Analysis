import { useRequireAuth } from 'hooks/useRequireAuth';
import Layout from 'components/dashboard/Layout';
import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import { useRouter } from 'next/router';
import { useState, useEffect, Fragment, useRef, ReactElement } from 'react';
import { getAnalysis, updateAnalysis } from 'services/analysis';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import {
  Viewer,
  Button,
  Position,
  Tooltip,
  PrimaryButton,
  Worker,
  PdfJs,
  DocumentLoadEvent,
} from '@react-pdf-viewer/core';
import {
  highlightPlugin,
  HighlightArea,
  MessageIcon,
  RenderHighlightTargetProps,
  RenderHighlightContentProps,
  RenderHighlightsProps,
} from '@react-pdf-viewer/highlight';
import {
  ToolbarSlot,
  toolbarPlugin,
  ToolbarProps,
  MoreActionsPopover,
} from '@react-pdf-viewer/toolbar';
import { useToast } from 'hooks/useToast';
import Link from 'next/link';
import OpenAI from 'openai-api';
import { getPlan } from 'utils/getPlan';
import { useAuth } from 'hooks/useAuth';

const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
const openai = new OpenAI(OPENAI_API_KEY);

interface Note {
  // The generated unique identifier
  id: number;
  // The note content
  content: string;
  // The list of highlight areas
  highlightAreas: HighlightArea[];
  // The selected text
  quote: string;
}

interface Summarizer {
  // The generated unique identifier
  id: number;
  // The summarizer content
  content: string;
  // The list of highlight areas
  highlightAreas: HighlightArea[];
  // The selected text
  quote: string;
}

interface Explainer {
  // The generated unique identifier
  id: number;
  // The explainer content
  content: string;
  // The list of highlight areas
  highlightAreas: HighlightArea[];
  // The selected text
  quote: string;
}

interface Keywordz {
  // The generated unique identifier
  id: number;
  // The keywordz content
  content: string[];
  // The list of highlight areas
  highlightAreas: HighlightArea[];
  // The selected text
  quote: string;
}

interface RaiseQuestions {
  // The generated unique identifier
  id: number;
  // The questions content
  content: string;
  // The list of highlight areas
  highlightAreas: HighlightArea[];
  // The selected text
  quote: string;
}

const AnalysisPage: React.FC = () => {
  const { user } = useRequireAuth();
  const { updateUser } = useAuth();
  const [pdfUrl, setPdfUrl] = useState('');
  const [message, setMessage] = useState('');
  const [hasCredits, setHasCredits] = useState(true);
  const [allowedCredits, setAllowedCredits] = useState(10);
  const [renderModal, setRenderModal] = useState(false);
  const [analysis, setAnalysis] = useState();
  const [credits, setCredits] = useState(0);
  const [plan, setPlan] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [summaries, setSummaries] = useState<Summarizer[]>([]);
  const [explanations, setExplanations] = useState<Explainer[]>([]);
  const [keywords, setKeywords] = useState<Keywordz[]>([]);
  const [questions, setQuestions] = useState<RaiseQuestions[]>([]);
  const [isSaved, setSaved] = useState(true);
  const [summaryLoader, setSummaryLoader] = useState(false);
  const [explainLoader, setExplainLoader] = useState(false);
  const [keywordLoader, setKeywordLoader] = useState(false);
  const [questionLoader, setQuestionLoader] = useState(false);
  const [mode, setMode] = useState('note');
  const { addToast } = useToast();
  const { push } = useRouter();

  const router = useRouter();
  const { id } = router.query;
  const route = router.query;

  let noteId = notes.length;
  let summariesId = summaries.length;
  let explanationsId = explanations.length;
  let keywordsId = keywords.length;
  let questionsId = questions.length;

  const noteEles: Map<number, HTMLElement> = new Map();
  const summariesEles: Map<number, HTMLElement> = new Map();
  const explanationsEles: Map<number, HTMLElement> = new Map();
  const keywordsEles: Map<number, HTMLElement> = new Map();
  const questionsEles: Map<number, HTMLElement> = new Map();

  const [currentDoc, setCurrentDoc] = useState<PdfJs.PdfDocument | null>(null);
  const notesContainerRef = useRef<HTMLDivElement | null>(null);
  const summariesContainerRef = useRef<HTMLDivElement | null>(null);
  const explanationsContainerRef = useRef<HTMLDivElement | null>(null);
  const keywordsContainerRef = useRef<HTMLDivElement | null>(null);
  const questionsContainerRef = useRef<HTMLDivElement | null>(null);

  const breadCrumbs = {
    back: {
      path: '/dashboard',
      text: 'Back',
    },
    first: {
      path: `/pdf/analyze/${id}`,
      text: 'Analyse',
    },
  };

  const saveProgress = () => {
    if (notes !== []) {
      updateAnalysis(String(id), { 'tools.notes': notes });
      setSaved(true);
    }
    if (summaries !== []) {
      updateAnalysis(String(id), { 'tools.summaries': summaries });
      setSaved(true);
    }
    if (explanations !== []) {
      updateAnalysis(String(id), { 'tools.explainations': explanations });
      setSaved(true);
    }
    if (keywords !== []) {
      updateAnalysis(String(id), { 'tools.keywords': keywords });
      setSaved(true);
    }
    if (questions !== []) {
      updateAnalysis(String(id), { 'tools.questions': questions });
      setSaved(true);
    }
  };

  const handleDocumentLoad = (e: DocumentLoadEvent) => {
    setCurrentDoc(e.doc);
    if (currentDoc && currentDoc !== e.doc) {
      // User opens new document
      setNotes([]);
      setSummaries([]);
      setExplanations([]);
      setKeywords([]);
      setQuestions([]);
    }
  };

  const renderHighlightTarget = (props: RenderHighlightTargetProps) => (
    <div
      style={{
        background: '#eee',
        display: 'flex',
        position: 'absolute',
        left: `${props.selectionRegion.left}%`,
        top: `${props.selectionRegion.top + props.selectionRegion.height}%`,
        transform: 'translate(0, 8px)',
      }}
    >
      <Tooltip
        position={Position.TopCenter}
        target={
          <Button
            onClick={() => {
              setMode('note');
              props.toggle();
            }}
          >
            <MessageIcon />
          </Button>
        }
        content={() => <div style={{ width: '100px' }}>Add a note</div>}
        offset={{ left: 0, top: -8 }}
      />
      <Tooltip
        position={Position.TopCenter}
        target={
          <div className="ml-4">
            <Button
              onClick={() => {
                setMode('summarize');
                props.toggle();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </Button>
          </div>
        }
        content={() => <div style={{ width: '100px' }}>Summarize text</div>}
        offset={{ left: 0, top: -8 }}
      />
      <Tooltip
        position={Position.TopCenter}
        target={
          <div className="ml-4">
            <Button
              onClick={() => {
                setMode('explain');
                props.toggle();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
            </Button>
          </div>
        }
        content={() => <div style={{ width: '100px' }}>Explain Text</div>}
        offset={{ left: 0, top: -8 }}
      />
      <Tooltip
        position={Position.TopCenter}
        target={
          <div className="ml-4">
            <Button
              onClick={() => {
                setMode('keyword');
                props.toggle();
              }}
            >
              <svg
                className="h-5 w-5 text-black"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                strokeWidth="1.4"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {' '}
                <path stroke="none" d="M0 0h24v24H0z" />{' '}
                <circle cx="8" cy="15" r="4" />{' '}
                <line x1="10.85" y1="12.15" x2="19" y2="4" />{' '}
                <line x1="18" y1="5" x2="20" y2="7" />{' '}
                <line x1="15" y1="8" x2="17" y2="10" />
              </svg>
            </Button>
          </div>
        }
        content={() => <div style={{ width: '100px' }}>Extract Keywords</div>}
        offset={{ left: 0, top: -8 }}
      />
      <Tooltip
        position={Position.TopCenter}
        target={
          <div className="ml-4">
            <Button
              onClick={() => {
                setMode('question');
                props.toggle();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </Button>
          </div>
        }
        content={() => <div style={{ width: '100px' }}>Raise Questions</div>}
        offset={{ left: 0, top: -8 }}
      />
    </div>
  );

  const renderHighlightContent = (props: RenderHighlightContentProps) => {
    let isDisabled = false;

    const addNote = () => {
      if (message !== '') {
        const note: Note = {
          id: ++noteId,
          content: message,
          highlightAreas: props.highlightAreas,
          quote: props.selectedText,
        };
        setNotes(notes.concat([note]));
        setSaved(false);
        props.cancel();
      }
    };

    const startSummarizer = async () => {
      if (allowedCredits < credits + 1) {
        setHasCredits(false);
      } else {
        setSummaryLoader(true);
        console.log('stating summarizer...');
        console.log(props.selectedText + 'tl;dr:');
        const newString = props.selectedText.replace(/\s+/g, ' ').trim();
        const gptResponse = await openai.complete({
          engine: 'davinci',
          prompt: newString + 'tl;dr:',
          maxTokens: 60,
          temperature: 0.3,
          topP: 1,
          presencePenalty: 0,
          frequencyPenalty: 0,
          bestOf: 1,
          n: 1,
          stream: false,
          stop: ['.'],
        });
        const summary: Summarizer = {
          id: ++summariesId,
          content: gptResponse.data.choices[0].text,
          highlightAreas: props.highlightAreas,
          quote: props.selectedText,
        };
        setCredits(credits + 1);
        const data = { credits: user.credits + 1 };
        updateUser({ id: user.uid, data }).then((data) => console.log(data));
        setSummaries(summaries.concat([summary]));
        setSummaryLoader(false);
        setSaved(false);
        props.cancel();
        console.log(gptResponse.data.choices[0].text);
      }
    };

    const startExplainer = async () => {
      if (allowedCredits < credits + 1) {
        setHasCredits(false);
      } else {
        setExplainLoader(true);
        console.log('stating explantions...');
        const newString = props.selectedText.replace(/\s+/g, ' ').trim();
        console.log(
          'My second grader asked me what this passage means:\n"""\n' +
            newString +
            '\n"""\nI rephrased it for him, in plain language a second grader can understand:\n"""\n'
        );
        const gptResponse = await openai.complete({
          engine: 'davinci',
          prompt:
            'My second grader asked me what this passage means:\n"""\n' +
            newString +
            '\n"""\nI rephrased it for him, in plain language a second grader can understand:\n"""\n',
          temperature: 0.5,
          maxTokens: 100,
          topP: 1,
          frequencyPenalty: 0.2,
          presencePenalty: 0,
          n: 1,
          stream: false,
          stop: ['""'],
        });
        const explanation: Explainer = {
          id: ++explanationsId,
          content: gptResponse.data.choices[0].text,
          highlightAreas: props.highlightAreas,
          quote: props.selectedText,
        };
        setCredits(credits + 1);
        const data = { credits: user.credits + 2 };
        updateUser({ id: user.uid, data });
        setExplanations(explanations.concat([explanation]));
        setExplainLoader(false);
        setSaved(false);
        props.cancel();
        console.log(gptResponse.data.choices[0].text);
      }
    };

    const startKeywordz = async () => {
      if (allowedCredits < credits + 1) {
        setHasCredits(false);
      } else {
        const newString = props.selectedText.replace(/\s+/g, ' ').trim();
        setKeywordLoader(true);
        console.log('Text: ' + newString + '\nKeywords:');
        const gptResponse = await openai.complete({
          engine: 'davinci',
          prompt: 'Text: ' + newString + '\n\nKeywords:',
          temperature: 0.3,
          maxTokens: 60,
          topP: 1,
          frequencyPenalty: 0.8,
          presencePenalty: 0,
          stop: ['\n'],
        });
        const keyword: Keywordz = {
          id: ++keywordsId,
          content: gptResponse.data.choices[0].text.split(','),
          highlightAreas: props.highlightAreas,
          quote: props.selectedText,
        };
        setCredits(credits + 1);
        const data = { credits: user.credits + 1 };
        updateUser({ id: user.uid, data });
        setKeywords(keywords.concat([keyword]));
        setKeywordLoader(false);
        setSaved(false);
        props.cancel();
        console.log(gptResponse.data.choices[0].text);
      }
    };

    const startQuestions = async () => {
      if (allowedCredits < credits + 1) {
        setHasCredits(false);
      } else {
        const newString = props.selectedText.replace(/\s+/g, ' ').trim();
        console.log(
          'Generate a list of questions for this text: ' + newString + ':\n\n1.'
        );
        setQuestionLoader(true);
        const gptResponse = await openai.complete({
          engine: 'davinci-instruct-beta',
          prompt:
            'Generate a list of questions for this text: ' +
            newString +
            ':\n\n1.',
          temperature: 0.8,
          maxTokens: 64,
          topP: 1,
          frequencyPenalty: 0,
          presencePenalty: 0,
          stop: ['\n\n'],
        });
        const question: RaiseQuestions = {
          id: ++questionsId,
          content: gptResponse.data.choices[0].text,
          highlightAreas: props.highlightAreas,
          quote: props.selectedText,
        };
        setCredits(credits + 1);
        const data = { credits: user.credits + 2 };
        updateUser({ id: user.uid, data });
        setQuestions(questions.concat([question]));
        setQuestionLoader(false);
        setSaved(false);
        props.cancel();
        console.log(gptResponse.data.choices[0].text);
      }
    };

    let textLength;
    if (plan == 'Standard') {
      textLength = 1000;
    } else if (plan == 'Pro') {
      textLength = 4500;
    } else {
      textLength = 500;
    }
    if (props.selectedText.length > textLength) {
      isDisabled = true;
    } else {
      isDisabled = false;
    }

    console.log(isDisabled);
    return (
      <div
        style={{
          background: '#fff',
          border: '1px solid rgba(0, 0, 0, .3)',
          borderRadius: '2px',
          padding: '8px',
          position: 'absolute',
          left: `${props.selectionRegion.left}%`,
          top: `${props.selectionRegion.top + props.selectionRegion.height}%`,
          zIndex: 1,
        }}
      >
        {mode === 'summarize' ? (
          <div>
            <div className="flex content-center justify-center text-lg font-bold leading-7 text-gray-800 sm:text-base sm:leading-9 sm:truncate">
              Text Length:&nbsp;
              <span
                className={`${isDisabled ? 'text-red-600' : 'text-green-500'}`}
              >{`${props.selectedText.length}`}</span>
              {plan == 'Standard' ? '/1000' : plan == 'Pro' ? '/1500' : '/500'}
            </div>
            {isDisabled && (
              <div className="w-72 flex content-center justify-center text-base font-bold leading-7 text-gray-500 tracking-tighter overflow-ellipsis sm:text-xs sm:leading-9 sm:truncate">
                <div className="mt-2 text-red-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                You must&nbsp;
                <div className="hover:underline no-underline text-blue-500">
                  <Link href={'/account/billing'}>upgrade</Link>
                </div>
                &nbsp;to summarize more text.
              </div>
            )}
            <div className="mt-4 flex content-center justify-center">
              <div style={{ marginRight: '8px' }}>
                <button
                  disabled={isDisabled || summaryLoader ? true : false}
                  onClick={startSummarizer}
                  className={`flex justify-center px-4 py-2 text-sm font-medium text-white transition duration-150 ease-in-out border border-transparent rounded-md ${
                    !isDisabled
                      ? 'bg-royal-blue-600'
                      : 'bg-gray-300 cursor-not-allowed'
                  } ${
                    !isDisabled && 'hover:bg-royal-blue-500'
                  } focus:outline-none ${
                    !isDisabled && 'focus:border-royal-blue-700'
                  } focus:shadow-outline-royal-blue ${
                    !isDisabled && 'active:bg-royal-blue-700'
                  }`}
                >
                  {summaryLoader && (
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 mr-2 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                  {summaryLoader ? `Processing` : `Summarize`}
                </button>
              </div>
              <button
                onClick={props.cancel}
                className="flex justify-center px-4 py-2 text-sm font-medium text-black transition duration-150 ease-in-out border border-transparent rounded-md bg-gray-300 hover:bg-gray-200 focus:outline-none focus:border-gray-400 focus:shadow-outline-gray active:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : mode === 'explain' ? (
          <div>
            <div className="flex content-center justify-center text-lg font-bold leading-7 text-gray-800 sm:text-base sm:leading-9 sm:truncate">
              Text Length:&nbsp;
              <span
                className={`${isDisabled ? 'text-red-600' : 'text-green-500'}`}
              >{`${props.selectedText.length}`}</span>
              {plan == 'Standard' ? '/1000' : plan == 'Pro' ? '/1500' : '/500'}
            </div>
            {isDisabled && (
              <div className="w-72 flex content-center justify-center text-base font-bold leading-7 text-gray-500 tracking-tighter overflow-ellipsis sm:text-xs sm:leading-9 sm:truncate">
                <div className="mt-2 text-red-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                You must&nbsp;
                <div className="hover:underline no-underline text-blue-500">
                  <Link href={'/account/billing'}>upgrade</Link>
                </div>
                &nbsp;to explain more text.
              </div>
            )}
            <div className="mt-4 flex content-center justify-center">
              <div style={{ marginRight: '8px' }}>
                <button
                  disabled={isDisabled || explainLoader ? true : false}
                  onClick={startExplainer}
                  className={`flex justify-center px-4 py-2 text-sm font-medium text-white transition duration-150 ease-in-out border border-transparent rounded-md ${
                    !isDisabled
                      ? 'bg-royal-blue-600'
                      : 'bg-gray-300 cursor-not-allowed'
                  } ${
                    !isDisabled && 'hover:bg-royal-blue-500'
                  } focus:outline-none ${
                    !isDisabled && 'focus:border-royal-blue-700'
                  } focus:shadow-outline-royal-blue ${
                    !isDisabled && 'active:bg-royal-blue-700'
                  }`}
                >
                  {explainLoader && (
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 mr-2 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                  {explainLoader ? `Processing` : `Explain`}
                </button>
              </div>
              <button
                onClick={props.cancel}
                className="flex justify-center px-4 py-2 text-sm font-medium text-black transition duration-150 ease-in-out border border-transparent rounded-md bg-gray-300 hover:bg-gray-200 focus:outline-none focus:border-gray-400 focus:shadow-outline-gray active:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : mode === 'keyword' ? (
          <div>
            <div className="flex content-center justify-center text-lg font-bold leading-7 text-gray-800 sm:text-base sm:leading-9 sm:truncate">
              Text Length:&nbsp;
              <span
                className={`${isDisabled ? 'text-red-600' : 'text-green-500'}`}
              >{`${props.selectedText.length}`}</span>
              {plan == 'Standard' ? '/1000' : plan == 'Pro' ? '/1500' : '/500'}
            </div>
            {isDisabled && (
              <div className="w-72 flex content-center text-center justify-center text-base font-bold leading-7 text-gray-500 tracking-tighter sm:text-xs sm:leading-9 sm:truncate">
                <div className="mt-2 text-red-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                You must&nbsp;
                <div className="hover:underline no-underline text-blue-500">
                  <Link href={'/account/billing'}>upgrade</Link>
                </div>
                &nbsp;to extract from more text.
              </div>
            )}
            <div className="mt-4 flex content-center justify-center">
              <div style={{ marginRight: '8px' }}>
                <button
                  disabled={isDisabled || keywordLoader ? true : false}
                  onClick={startKeywordz}
                  className={`flex justify-center px-4 py-2 text-sm font-medium text-white transition duration-150 ease-in-out border border-transparent rounded-md ${
                    !isDisabled
                      ? 'bg-royal-blue-600'
                      : 'bg-gray-300 cursor-not-allowed'
                  } ${
                    !isDisabled && 'hover:bg-royal-blue-500'
                  } focus:outline-none ${
                    !isDisabled && 'focus:border-royal-blue-700'
                  } focus:shadow-outline-royal-blue ${
                    !isDisabled && 'active:bg-royal-blue-700'
                  }`}
                >
                  {keywordLoader && (
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 mr-2 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                  {keywordLoader ? `Processing` : `Extract`}
                </button>
              </div>
              <button
                onClick={props.cancel}
                className="flex justify-center px-4 py-2 text-sm font-medium text-black transition duration-150 ease-in-out border border-transparent rounded-md bg-gray-300 hover:bg-gray-200 focus:outline-none focus:border-gray-400 focus:shadow-outline-gray active:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : mode === 'question' ? (
          <div>
            <div className="flex content-center justify-center text-lg font-bold leading-7 text-gray-800 sm:text-base sm:leading-9 sm:truncate">
              Text Length:&nbsp;
              <span
                className={`${isDisabled ? 'text-red-600' : 'text-green-500'}`}
              >{`${props.selectedText.length}`}</span>
              {plan == 'Standard' ? '/1000' : plan == 'Pro' ? '/1500' : '/500'}
            </div>
            {isDisabled && (
              <div className="w-72 flex content-center text-center justify-center text-base font-bold leading-7 text-gray-500 tracking-tighter sm:text-xs sm:leading-9 sm:truncate">
                <div className="mt-2 text-red-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                You must&nbsp;
                <div className="hover:underline no-underline text-blue-500">
                  <Link href={'/account/billing'}>upgrade</Link>
                </div>
                &nbsp;to raise questions from more text.
              </div>
            )}
            <div className="mt-4 flex content-center justify-center">
              <div style={{ marginRight: '8px' }}>
                <button
                  disabled={isDisabled || questionLoader ? true : false}
                  onClick={startQuestions}
                  className={`flex justify-center px-4 py-2 text-sm font-medium text-white transition duration-150 ease-in-out border border-transparent rounded-md ${
                    !isDisabled
                      ? 'bg-royal-blue-600'
                      : 'bg-gray-300 cursor-not-allowed'
                  } ${
                    !isDisabled && 'hover:bg-royal-blue-500'
                  } focus:outline-none ${
                    !isDisabled && 'focus:border-royal-blue-700'
                  } focus:shadow-outline-royal-blue ${
                    !isDisabled && 'active:bg-royal-blue-700'
                  }`}
                >
                  {questionLoader && (
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 mr-2 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                  {questionLoader ? `Processing` : `Raise Questions`}
                </button>
              </div>
              <button
                onClick={props.cancel}
                className="flex justify-center px-4 py-2 text-sm font-medium text-black transition duration-150 ease-in-out border border-transparent rounded-md bg-gray-300 hover:bg-gray-200 focus:outline-none focus:border-gray-400 focus:shadow-outline-gray active:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div>
              <textarea
                rows={3}
                style={{
                  border: '1px solid rgba(0, 0, 0, .3)',
                }}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: '8px',
              }}
            >
              <div style={{ marginRight: '8px' }}>
                <PrimaryButton onClick={addNote}>Add</PrimaryButton>
              </div>
              <Button onClick={props.cancel}>Cancel</Button>
            </div>
          </>
        )}
      </div>
    );
  };

  const renderHighlights = (props: RenderHighlightsProps) => (
    <div>
      {summaries.map((summary) => {
        console.log(summaries);
        return (
          <Fragment key={summary.id}>
            {summary.highlightAreas
              .filter((area) => area.pageIndex === props.pageIndex)
              .map((area, idx) => (
                <div
                  key={idx}
                  style={Object.assign(
                    {},
                    {
                      background: 'cyan',
                      opacity: 0.4,
                    },
                    props.getCssProperties(area, props.rotation)
                  )}
                  onClick={() => jumpToSummary(summary)}
                />
              ))}
          </Fragment>
        );
      })}
      {notes.map((note) => (
        <Fragment key={note.id}>
          {note.highlightAreas
            .filter((area) => area.pageIndex === props.pageIndex)
            .map((area, idx) => (
              <div
                key={idx}
                style={Object.assign(
                  {},
                  {
                    background: 'yellow',
                    opacity: 0.4,
                  },
                  props.getCssProperties(area, props.rotation)
                )}
                onClick={() => jumpToNote(note)}
              />
            ))}
        </Fragment>
      ))}
      {explanations.map((explain) => {
        console.log(explanations);
        return (
          <Fragment key={explain.id}>
            {explain.highlightAreas
              .filter((area) => area.pageIndex === props.pageIndex)
              .map((area, idx) => (
                <div
                  key={idx}
                  style={Object.assign(
                    {},
                    {
                      background: 'green',
                      opacity: 0.4,
                    },
                    props.getCssProperties(area, props.rotation)
                  )}
                  onClick={() => jumpToExplanation(explain)}
                />
              ))}
          </Fragment>
        );
      })}
      {keywords.map((keyword) => {
        console.log(keywords);
        return (
          <Fragment key={keyword.id}>
            {keyword.highlightAreas
              .filter((area) => area.pageIndex === props.pageIndex)
              .map((area, idx) => (
                <div
                  key={idx}
                  style={Object.assign(
                    {},
                    {
                      background: 'pink',
                      opacity: 0.4,
                    },
                    props.getCssProperties(area, props.rotation)
                  )}
                  onClick={() => jumpToKeyword(keyword)}
                />
              ))}
          </Fragment>
        );
      })}
      {questions.map((question) => {
        console.log(question);
        return (
          <Fragment key={question.id}>
            {question.highlightAreas
              .filter((area) => area.pageIndex === props.pageIndex)
              .map((area, idx) => (
                <div
                  key={idx}
                  style={Object.assign(
                    {},
                    {
                      background: 'purple',
                      opacity: 0.4,
                    },
                    props.getCssProperties(area, props.rotation)
                  )}
                  onClick={() => jumpToQuestion(question)}
                />
              ))}
          </Fragment>
        );
      })}
    </div>
  );

  const highlightPluginInstance = highlightPlugin({
    renderHighlightTarget,
    renderHighlightContent,
    renderHighlights,
  });

  const { jumpToHighlightArea } = highlightPluginInstance;

  const sidebarNotes = (
    <div
      ref={notesContainerRef}
      style={{
        overflow: 'auto',
        width: '100%',
      }}
    >
      {notes.length === 0 && (
        <div style={{ textAlign: 'center' }}>There is no note</div>
      )}
      {notes.map((note) => {
        return (
          <div
            key={note.id}
            style={{
              borderBottom: '1px solid rgba(0, 0, 0, .3)',
              cursor: 'pointer',
              padding: '8px',
            }}
            onClick={() => jumpToHighlightArea(note.highlightAreas[0])}
            ref={(ref): void => {
              noteEles.set(note.id, ref as HTMLElement);
            }}
          >
            <blockquote
              style={{
                borderLeft: '2px solid rgba(0, 0, 0, 0.2)',
                fontSize: '.75rem',
                lineHeight: 1.5,
                margin: '0 0 8px 0',
                paddingLeft: '8px',
                textAlign: 'justify',
              }}
            >
              {note.quote}
            </blockquote>
            {note.content}
          </div>
        );
      })}
    </div>
  );

  const SummariesNotes = (
    <div
      ref={summariesContainerRef}
      style={{
        overflow: 'auto',
        width: '100%',
      }}
    >
      {summaries.length === 0 && (
        <div style={{ textAlign: 'center' }}>There are no summaries saved.</div>
      )}
      {summaries.map((summary) => {
        return (
          <div
            key={summary.id}
            style={{
              borderBottom: '1px solid rgba(0, 0, 0, .3)',
              cursor: 'pointer',
              padding: '8px',
            }}
            className="flex flex-col justify-center content-center text-center"
            onClick={() => jumpToHighlightArea(summary.highlightAreas[0])}
            ref={(ref): void => {
              summariesEles.set(summary.id, ref as HTMLElement);
            }}
          >
            <blockquote
              className="truncate"
              style={{
                borderLeft: '2px solid rgba(0, 0, 0, 0.2)',
                fontSize: '.75rem',
                lineHeight: 1.5,
                margin: '0 0 8px 0',
                paddingLeft: '8px',
                textAlign: 'justify',
              }}
            >
              {summary.quote}
            </blockquote>
            <div className="justify-self-center align-middle bg-blue-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-center shadow-xl overflow-hidden">
              <div className="mx-2 my-4">{summary.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const explanationsNotes = (
    <div
      ref={explanationsContainerRef}
      style={{
        overflow: 'auto',
        width: '100%',
      }}
    >
      {explanations.length === 0 && (
        <div style={{ textAlign: 'center' }}>
          No explaination has been saved.
        </div>
      )}
      {explanations.map((explanation) => {
        return (
          <div
            key={explanation.id}
            style={{
              borderBottom: '1px solid rgba(0, 0, 0, .3)',
              cursor: 'pointer',
              padding: '8px',
            }}
            className="flex flex-col justify-center content-center text-center"
            onClick={() => jumpToHighlightArea(explanation.highlightAreas[0])}
            ref={(ref): void => {
              explanationsEles.set(explanation.id, ref as HTMLElement);
            }}
          >
            <blockquote
              className="truncate"
              style={{
                borderLeft: '2px solid rgba(0, 0, 0, 0.2)',
                fontSize: '.75rem',
                lineHeight: 1.5,
                margin: '0 0 8px 0',
                paddingLeft: '8px',
                textAlign: 'justify',
              }}
            >
              {explanation.quote}
            </blockquote>
            <div className="justify-self-center align-middle bg-green-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-center shadow-xl overflow-hidden">
              <div className="mx-2 my-4">{explanation.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const keywordsNotes = (
    <div
      ref={keywordsContainerRef}
      style={{
        overflow: 'auto',
        width: '100%',
      }}
    >
      {keywords.length === 0 && (
        <div style={{ textAlign: 'center' }}>
          No explaination has been saved.
        </div>
      )}
      {keywords.map((keyword) => {
        console.log(keyword);
        return (
          <div
            key={keyword.id}
            style={{
              borderBottom: '1px solid rgba(0, 0, 0, .3)',
              cursor: 'pointer',
              padding: '8px',
            }}
            className="flex flex-col justify-center content-center text-center"
            onClick={() => jumpToHighlightArea(keyword.highlightAreas[0])}
            ref={(ref): void => {
              keywordsEles.set(keyword.id, ref as HTMLElement);
            }}
          >
            <blockquote
              className="truncate"
              style={{
                borderLeft: '2px solid rgba(0, 0, 0, 0.2)',
                fontSize: '.75rem',
                lineHeight: 1.5,
                margin: '0 0 8px 0',
                paddingLeft: '8px',
                textAlign: 'justify',
              }}
            >
              {keyword.quote}
            </blockquote>
            <div className="bg-pink-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-left shadow-xl overflow-hidden">
              <div className="ml-4 mr-2 my-4">
                <ul className="list-disc list-inside">
                  {keyword.content.map((key, index) => (
                    <li key={key + `${index}`}>{key}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const QuestionsNotes = (
    <div
      ref={questionsContainerRef}
      style={{
        overflow: 'auto',
        width: '100%',
      }}
    >
      {questions.length === 0 && (
        <div style={{ textAlign: 'center' }}>No Questions has been saved.</div>
      )}
      {questions.map((question) => {
        return (
          <div
            key={question.id}
            style={{
              borderBottom: '1px solid rgba(0, 0, 0, .3)',
              cursor: 'pointer',
              padding: '8px',
            }}
            className="flex flex-col justify-center content-center text-center"
            onClick={() => jumpToHighlightArea(question.highlightAreas[0])}
            ref={(ref): void => {
              questionsEles.set(question.id, ref as HTMLElement);
            }}
          >
            <blockquote
              className="truncate"
              style={{
                borderLeft: '2px solid rgba(0, 0, 0, 0.2)',
                fontSize: '.75rem',
                lineHeight: 1.5,
                margin: '0 0 8px 0',
                paddingLeft: '8px',
                textAlign: 'justify',
              }}
            >
              {question.quote}
            </blockquote>
            <div className="bg-pink-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-left shadow-xl overflow-hidden">
              <div className="ml-4 mr-2 my-4">
                <ul className="list-decimal list-inside">
                  {question.content.split('\n').map((key, index) => (
                    <li key={key + `${index}`}>
                      {index === 0
                        ? key
                        : isNaN(Number(key[2])) || key === '.' || key === ' '
                        ? key.slice(4)
                        : key.slice(3)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderToolbar = (Toolbar: (props: ToolbarProps) => ReactElement) => (
    <Toolbar>
      {(slots: ToolbarSlot) => {
        const {
          SwitchTheme,
          CurrentPageInput,
          Download,
          EnterFullScreen,
          GoToNextPage,
          GoToPreviousPage,
          NumberOfPages,
          Print,
          ShowSearchPopover,
          Zoom,
          ZoomIn,
          ZoomOut,
        } = slots;
        return (
          <>
            <div style={{ padding: '0px 2px' }}>
              <ShowSearchPopover />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <GoToPreviousPage />
            </div>
            <div style={{ padding: '0px 2px', width: '4rem' }}>
              <CurrentPageInput />
            </div>
            <div style={{ padding: '0px 2px' }}>
              / <NumberOfPages />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <GoToNextPage />
            </div>
            <div style={{ padding: '0px 2px', marginLeft: 'auto' }}>
              <ZoomOut />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <Zoom />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <ZoomIn />
            </div>
            <div
              style={{
                padding: '0px 2px',
                marginLeft: 'auto',
              }}
            >
              <Tooltip
                position={Position.BottomCenter}
                target={
                  <button
                    disabled={isSaved ? true : false}
                    onClick={saveProgress}
                    aria-label="Save"
                    className="rpv-core__minimal-button w-full"
                    type="button"
                  >
                    {isSaved ? (
                      <div className="flex">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="blue"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <div className="font-semibold text-indigo-600">
                          Saved
                        </div>
                      </div>
                    ) : (
                      <div className="flex">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="red"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                        <div className="font-semibold text-indigo-600">
                          Not Saved
                        </div>
                      </div>
                    )}
                  </button>
                }
                content={() => <div>Save</div>}
                offset={{ left: 0, top: 10 }}
              />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <SwitchTheme />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <EnterFullScreen />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <Download />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <Print />
            </div>
            <div style={{ padding: '0px 2px' }}>
              <MoreActionsPopover toolbarSlot={slots} />
            </div>
          </>
        );
      }}
    </Toolbar>
  );

  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    renderToolbar,
    sidebarTabs: (defaultTabs) =>
      defaultTabs.concat([
        {
          content: sidebarNotes,
          icon: <MessageIcon />,
          title: 'Notes',
        },
        {
          content: SummariesNotes,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          ),
          title: 'Summaries',
        },
        {
          content: explanationsNotes,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
              />
            </svg>
          ),
          title: 'Explanations',
        },
        {
          content: keywordsNotes,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          ),
          title: 'Keywords',
        },
        {
          content: QuestionsNotes,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          ),
          title: 'Questions',
        },
      ]),
  });

  const { activateTab } = defaultLayoutPluginInstance;

  const jumpToNote = (note: Note) => {
    activateTab(3);
    const notesContainer = notesContainerRef.current;
    if (noteEles.has(note.id) && notesContainer) {
      notesContainer.scrollTop = noteEles
        .get(note.id)
        .getBoundingClientRect().top;
    }
  };

  const jumpToSummary = (summary: Summarizer) => {
    activateTab(4);
    const summaryContainer = summariesContainerRef.current;
    if (summariesEles.has(summary.id) && summaryContainer) {
      summaryContainer.scrollTop = summariesEles
        .get(summary.id)
        .getBoundingClientRect().top;
    }
  };

  const jumpToExplanation = (explanation: Explainer) => {
    activateTab(5);
    const explanationsContainer = explanationsContainerRef.current;
    if (explanationsEles.has(explanation.id) && explanationsContainer) {
      explanationsContainer.scrollTop = explanationsEles
        .get(explanation.id)
        .getBoundingClientRect().top;
    }
  };

  const jumpToKeyword = (keyword: Keywordz) => {
    activateTab(6);
    const keywordsContainer = keywordsContainerRef.current;
    if (keywordsEles.has(keyword.id) && keywordsContainer) {
      keywordsContainer.scrollTop = keywordsEles
        .get(keyword.id)
        .getBoundingClientRect().top;
    }
  };

  const jumpToQuestion = (question: RaiseQuestions) => {
    activateTab(7);
    const questionsContainer = questionsContainerRef.current;
    if (questionsEles.has(question.id) && questionsContainer) {
      questionsContainer.scrollTop = questionsEles
        .get(question.id)
        .getBoundingClientRect().top;
    }
  };

  useEffect(() => {
    if (user?.uid) {
      console.log(user);
      try {
        if (route.hasOwnProperty('saved')) {
          if (route.saved === 'true') {
            getAnalysis(String(id)).then((data) => {
              setAnalysis(data);
              getPlan(user).then((plan) => {
                setPlan(plan);
                setCredits(user.credits);
                let amount;
                if (plan === 'Standard') {
                  amount = 150;
                  setAllowedCredits(150);
                }
                if (plan === 'Pro') {
                  amount = 250;
                  setAllowedCredits(250);
                } else {
                  amount = 10;
                  setAllowedCredits(10);
                }
                if (user.credits >= amount) {
                  setHasCredits(false);
                } else {
                  setHasCredits(true);
                }
              });
              console.log(data);
              setPdfUrl(data.pdfUrl);
              const notes = data['tools']['notes'];
              if (notes[0] === null) {
                setNotes(notes.slice(1));
              } else {
                setNotes(notes);
              }
              const summaries = data['tools']['summaries'];
              if (summaries[0] === null) {
                setSummaries(summaries.slice(1));
              } else {
                setSummaries(summaries);
              }
              const explanations = data['tools']['explainations'];
              if (explanations[0] === null) {
                setExplanations(explanations.slice(1));
              } else {
                setExplanations(explanations);
              }
              const keywords = data['tools']['keywords'];
              if (keywords[0] === null) {
                setKeywords(keywords.slice(1));
              } else {
                setKeywords(keywords);
              }
              let questions = data['tools']['questions'];
              if (questions === undefined) {
                questions = [];
              }
              if (questions[0] === null) {
                setQuestions(questions.slice(1));
              } else {
                setQuestions(questions);
              }
              console.log(notes);
            });
          }
        } else if (route.hasOwnProperty('new')) {
          if (route.new == 'true') {
            getAnalysis(String(id)).then((data) => {
              setAnalysis(data);
              getPlan(user).then((plan) => {
                setPlan(plan);
                setCredits(user.credits);
                let amount;
                if (plan === 'Standard') {
                  amount = 150;
                  setAllowedCredits(150);
                }
                if (plan === 'Pro') {
                  amount = 250;
                  setAllowedCredits(250);
                } else {
                  amount = 10;
                  setAllowedCredits(10);
                }
                if (user.credits >= amount) {
                  setHasCredits(false);
                } else {
                  setHasCredits(true);
                }
              });
              console.log(data);
              setPdfUrl(data.pdfUrl);
            });
          }
        } else {
          push('/dashboard');
          addToast({
            title: 'Error',
            description: 'There was an error getting the document.',
            type: 'error',
          });
        }
      } catch (_err) {
        console.error(_err);
        push('/dashboard');
        addToast({
          title: 'Error',
          description: 'There was an error getting the document.',
          type: 'error',
        });
      }
    }
  }, [user?.uid]);

  if (!user) return null;

  return (
    <Layout>
      <div className=" py-10 pb-12 mx-auto max-w-screen-2xl ">
        <header className="pb-4 pl-3 mb-6 border-b-2 border-gray-300 sm:py-6">
          {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
          <div className="mt-2 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-gray-800 sm:text-3xl sm:leading-9 sm:truncate">
                Document Analysis
              </h2>
            </div>
          </div>
        </header>

        <div className="w-full p-0 h-screen overflowx-hidden bg-white rounded-lg shadow-md">
          {hasCredits ? (
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@2.8.335/legacy/build/pdf.worker.js">
              {pdfUrl === '' || pdfUrl === undefined || pdfUrl === null ? (
                <h2 className="text-2xl font-bold leading-7 text-gray-800 sm:text-3xl sm:leading-9 sm:truncate"></h2>
              ) : (
                <Viewer
                  fileUrl={pdfUrl}
                  plugins={[
                    defaultLayoutPluginInstance,
                    highlightPluginInstance,
                  ]}
                  onDocumentLoad={handleDocumentLoad}
                />
              )}
            </Worker>
          ) : (
            <div className="flex h-4/5 justify-center items-center">
              <div className="text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-36 w-36 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <div className="mx-auto text-center text-xl text-gray-600 mb-8 w-3/5">
                  You&apos;re out of credits. Please upgrade or wait for your
                  plan to renew.
                </div>
                <a
                  href="/account/billing"
                  className="px-6 py-2 mt-10 text-sm font-medium leading-5 text-center text-white capitalize bg-blue-600 rounded-lg hover:bg-blue-500 md:mx-0 md:w-auto focus:outline-none"
                >
                  Upgrade
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AnalysisPage;
