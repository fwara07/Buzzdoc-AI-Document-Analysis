import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import { useWindupString } from 'windups';
import Layout from 'components/dashboard/Layout';
import { useRequireAuth } from 'hooks/useRequireAuth';
import ReactSplit, { SplitDirection } from '@devbookhq/splitter';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import Say from 'react-say';
import { getPlan } from 'utils/getPlan';
import OpenAI from 'openai-api';
import { useAuth } from 'hooks/useAuth';

const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
const openai = new OpenAI(OPENAI_API_KEY);

const PlainTextPage = () => {
  const [count, setCount] = useState(0);
  const [allowedChar, setAllowedChar] = useState(0);
  const [renderModal, setRenderModal] = useState(false);
  const [results, setResults] = useState('Loading...');
  const [content, setContent] = useState('');
  const [mode, setMode] = useState(1);
  const [start, setStart] = useState(false);
  const [hasCredits, setHasCredits] = useState(true);
  const [allowedCredits, setAllowedCredits] = useState(10);
  const [credits, setCredits] = useState(0);
  const { user } = useRequireAuth();
  const { updateUser } = useAuth();
  const router = useRouter();
  const { id } = router.query;
  const route = router.query;

  const [text] = useWindupString(results, {
    pace: (char: string) => {
      return 10;
    },
  });

  useEffect(() => {
    if (user?.uid) {
      setCredits(user.credits);
      getPlan(user).then((plan) => {
        if (plan == 'Standard') {
          setAllowedCredits(150);
          setAllowedChar(2000);
        } else if (plan == 'Pro') {
          setAllowedCredits(250);
          setAllowedChar(4500);
        } else {
          setAllowedCredits(10);
          setAllowedChar(500);
        }
      });
      if (credits >= allowedCredits) {
        setHasCredits(false);
      }
    }
  }, [user?.uid]);

  const makeRequest = async (
    engine,
    prompt,
    temp,
    maxtokens,
    top,
    freq,
    pres,
    stop
  ) => {
    let gptResponse;
    if (stop[0] === null) {
      gptResponse = await openai.complete({
        engine: engine,
        prompt: prompt,
        temperature: temp,
        maxTokens: maxtokens,
        topP: top,
        frequencyPenalty: freq,
        presencePenalty: pres,
      });
    } else {
      gptResponse = await openai.complete({
        engine: engine,
        prompt: prompt,
        temperature: temp,
        maxTokens: maxtokens,
        topP: top,
        frequencyPenalty: freq,
        presencePenalty: pres,
        stop: stop,
      });
    }
    setResults(gptResponse.data.choices[0].text);
  };

  const analyseContent = (mode: number) => {
    if (credits + 1 > allowedCredits) {
      setHasCredits(true);
    } else {
      if (content.length !== 0) {
        setMode(mode);
        if (mode === 1) {
          let prompt;
          if (content.split(' ').length > 1) {
            prompt =
              'What is the meaning of the sentence ' +
              content.replace(/\s+/g, ' ').trim() +
              '\n\nMeaning:';
          } else {
            prompt =
              'What is the meaning of the word ' +
              content.replace(/\s+/g, ' ').trim() +
              '\n\nMeaning:';
          }
          const data = { credits: user.credits + 1 };
          updateUser({ id: user.uid, data });
          makeRequest('ada-instruct-beta', prompt, 0.7, 64, 0.98, 0, 0, [
            '\\n\\n###\\n\\n',
          ]);
        } else if (mode === 2) {
          const prompt = `Correct the following text to standard English: ${content
            .replace(/\s+/g, ' ')
            .trim()}\nCorrection:`;
          const data = { credits: user.credits + 1 };
          updateUser({ id: user.uid, data });
          makeRequest('davinci', prompt, 0, 715, 1, 0, 0, ['\n']);
        } else if (mode === 3) {
          const prompt = `Generate a long paragraph on ${content
            .replace(/\s+/g, ' ')
            .trim()}\n\nParagraph:`;
          const data = { credits: user.credits + 1 };
          updateUser({ id: user.uid, data });
          makeRequest('curie-instruct-beta-v2', prompt, 0.3, 715, 1, 0, 0, [
            null,
          ]);
        } else if (mode === 4) {
          const prompt = `Re-phrase this piece of text: ${content
            .replace(/\s+/g, ' ')
            .trim()}\nNow re-phrase:`;
          const data = { credits: user.credits + 1 };
          updateUser({ id: user.uid, data });
          makeRequest('ada-instruct-beta', prompt, 0.3, 715, 1, 0, 0, [null]);
        } else if (mode === 5) {
          const prompt = `Analyze the following piece of text: ${content
            .replace(/\s+/g, ' ')
            .trim()}\n\nAnalysis:`;
          const data = { credits: user.credits + 1 };
          updateUser({ id: user.uid, data });
          makeRequest('babbage-instruct-beta', prompt, 0.7, 715, 1, 0, 0, [
            '\n',
          ]);
        }
      }
      setRenderModal(true);
    }
  };

  if (!user) return null;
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

  const selector = useCallback(
    (voices) => [...voices].find((v) => v.lang === window.navigator.language),
    []
  );
  return (
    <Layout>
      <div className=" py-10 pb-12 mx-auto max-w-screen-2xl ">
        <header className="pb-4 pl-3 mb-6 border-b-2 border-gray-300 sm:py-6">
          {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
          <div className="mt-2 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-gray-800 sm:text-3xl sm:leading-9 sm:truncate">
                Plain text Analysis
              </h2>
            </div>
          </div>
        </header>
        <div className="flex items-strecht justify-evenly w-full p-0 divide-x h-screen overflowx-hidden bg-white rounded-lg shadow-md">
          <ReactSplit
            direction={SplitDirection.Horizontal}
            minWidths={[400, 400]}
            gutterClassName="bg-gray-400 h-7/8"
          >
            <div className="overflow-y-auto w-7/8 h-full px-16 py-12">
              <div className="flex mb-6">
                <div className="text-3xl flex items-center justify-center p-8 h-12 w-12 bg-blue-200 rounded-full">
                  ✎
                </div>
                <div className="font-bold ml-6 text-lg">
                  Write Content <br></br>
                  <span className="font-normal text-base">
                    And Start Analyzing
                  </span>
                </div>
              </div>
              <div className="text-gray-800 font-semibold">Content</div>
              <textarea
                onChange={(e) => {
                  setCount(e.target.value.length);
                  setContent(e.target.value);
                }}
                maxLength={allowedChar}
                placeholder="Start Typing..."
                className="p-2 border rounded-lg resize-y w-full hover:border-blue-200 h-2/4 focus:outline-none focus:border-blue-300 focus:ring-1 focus:ring-blue-300"
              />
              <div className="grid justify-items-stretch">
                <p className="justify-self-end italic ">
                  {count}/{allowedChar}
                </p>
              </div>
            </div>
            {/* Analysis TOOLS */}
            <div className="overflow-y-auto h-full">
              <div className="leading-loose tracking-wider underline underline-offset-8 px-16 pt-10 pb-14 font-extrabold text-3xl capitalize text-gray-900">
                AI tools
              </div>
              {/* -- Modal -- */}
              {renderModal && (
                <>
                  <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                    <div className="relative mx-auto max-w-7xl w-full ">
                      {/*content*/}
                      <div className="border rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                        {/*header*/}
                        <div className="flex items-start text-gray-900 justify-between p-5 border border-solid border-gray-200 rounded-lg">
                          <div className="text-2xl flex items-center justify-center p-6 h-8 w-8 bg-green-200 rounded-full">
                            {hasCredits ? '✔' : '❌'}
                          </div>
                          <h3 className="text-xl pl-4 mt-2 font-semibold">
                            Results
                          </h3>
                          <button
                            className="ml-auto bg-transparent border-0 text-black float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                            onClick={() => {
                              setRenderModal(false);
                              setResults('Loading...');
                              setStart(false);
                            }}
                          >
                            <span className="bg-transparent text-gray-900 h-6 w-6 text-2xl block outline-none focus:outline-none">
                              x
                            </span>
                          </button>
                        </div>
                        {/*body*/}
                        <div className="">
                          <div className="flex justify-center mt-14">
                            <div className="relative w-full md:w-4/5">
                              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
                              <div className="flex relative content-center items-center px-2 pt-2 pb-2 bg-gray-100 shadow-2xl sm:rounded-3xl sm:p-10">
                                {mode === 6 ? (
                                  <>
                                    <button
                                      className="flex mx-auto bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-48"
                                      onClick={() => setStart(true)}
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`ml-auto h-6 w-6 ${
                                          start && 'animate-bounce'
                                        }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                                        />
                                      </svg>
                                      <div className="pl-2 mr-auto">Start</div>
                                    </button>
                                    {start && (
                                      <Say
                                        onEnd={() => {
                                          setStart(false);
                                        }}
                                        voice={selector}
                                        pitch={1}
                                        rate={1}
                                        text={content}
                                      />
                                    )}
                                  </>
                                ) : hasCredits ? (
                                  <div className="bg-white p-10 leading-loose text-lg rounded-lg resize-y w-full hover:border-blue-200 h-auto">
                                    {text}
                                  </div>
                                ) : (
                                  <div className="bg-white flex h-full w-full p-10 justify-center items-center">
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
                                        You&apos;re out of credits. Please
                                        upgrade or wait for your plan to renew.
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
                          </div>
                        </div>
                        {/*footer*/}
                        <div className="flex items-center justify-end p-6 border border-solid border-gray-200 rounded-b">
                          <button
                            className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button"
                            onClick={() => {
                              setRenderModal(false);
                              setResults('Loading...');
                              setStart(false);
                            }}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
                </>
              )}
              {/* -- End Modal -- */}
              <div className="grid grid-cols-2 gap-4 w-full px-20 pt-18 pb-8">
                <button
                  onClick={() => analyseContent(1)}
                  className="max-w-fit hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 rounded-xl border flex justify-center"
                >
                  <div className=" relative justify-center mt-2">
                    <div className="absolute flex top-0 right-0 p-3 space-x-1"></div>
                    <span className="absolute -left-4 -top-8 bg-green-500 flex justify-center items-center rounded-full w-12 h-12 text-gray-50 font-bold">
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
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </span>
                    <div className="pl-8 pr-4 font-bold text-lg mb-2">
                      Quick Lookup
                    </div>
                    <p className="pl-8 pr-4 mb-6 text-sm">
                      Get the meaning of your content, whether it&apos; s a
                      word, sentence or paragraph
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => analyseContent(2)}
                  className="max-w-fit hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 rounded-xl border flex justify-center"
                >
                  <div className=" relative justify-center mt-2">
                    <div className="absolute flex top-0 right-0 p-3 space-x-1"></div>
                    <span className="absolute -left-4 -top-8 bg-green-500 flex justify-center items-center rounded-full w-12 h-12 text-gray-50 font-bold">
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
                          strokeWidth={2}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        />
                      </svg>
                    </span>
                    <div className="pl-8 pr-4 font-bold text-lg mb-2">
                      Grammar Correction
                    </div>
                    <p className="pl-8 pr-4 mb-6 text-sm">
                      Correct your content&apos;s grammar, spelling,
                      poncutation, etc
                    </p>
                  </div>
                </button>
              </div>
              <hr className="mx-auto border-2 border-double bg-gray-500 text-gray-500 h-px w-5/6"></hr>
              <div className="grid grid-cols-2 gap-4 w-full px-20 pt-20 pb-10">
                <button
                  onClick={() => analyseContent(3)}
                  className="max-w-fit hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 rounded-xl border flex justify-center"
                >
                  <div className=" relative justify-center mt-2">
                    <div className="absolute flex top-0 right-0 p-3 space-x-1"></div>
                    <span className="absolute -left-4 -top-8 bg-green-500 flex justify-center items-center rounded-full w-12 h-12 text-gray-50 font-bold">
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
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h7"
                        />
                      </svg>
                    </span>
                    <div className="pl-8 pr-4 font-bold text-lg mb-2">
                      Paragraph Generator
                    </div>
                    <p className="pl-8 pr-4 mb-6 text-sm">
                      Generate a paragraph based on the content you already have
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => analyseContent(4)}
                  className="max-w-fit hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 rounded-xl border flex justify-center"
                >
                  <div className=" relative justify-center mt-2">
                    <div className="absolute flex top-0 right-0 p-3 space-x-1"></div>
                    <span className="absolute -left-4 -top-8 bg-green-500 flex justify-center items-center rounded-full w-12 h-12 text-gray-50 font-bold">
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
                          strokeWidth={2}
                          d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                        />
                      </svg>
                    </span>
                    <div className="pl-8 pr-4 font-bold text-lg mb-2">
                      Super Re-phraser
                    </div>
                    <p className="pl-8 pr-4 mb-6 text-sm">
                      Rephrase your content to avoid plagiarism or to avoid
                      being repetitive
                    </p>
                  </div>
                </button>
              </div>
              <hr className="mx-auto border-2 border-double bg-gray-500 text-gray-500 h-px w-5/6"></hr>
              <div className="grid grid-cols-2 gap-4 w-full px-20 pt-20 pb-10">
                <button
                  onClick={() => analyseContent(5)}
                  className="max-w-fit hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 rounded-xl border flex justify-center"
                >
                  <div className=" relative justify-center mt-2">
                    <div className="absolute flex top-0 right-0 p-3 space-x-1"></div>
                    <span className="absolute -left-4 -top-8 bg-green-500 flex justify-center items-center rounded-full w-12 h-12 text-gray-50 font-bold">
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
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </span>
                    <div className="pl-8 pr-4 font-bold text-lg mb-2">
                      Raw Analysis
                    </div>
                    <p className="pl-8 pr-4 mb-6 text-sm">
                      Use the AI to created a detailed analysis of your content
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => analyseContent(6)}
                  className="max-w-fit hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 rounded-xl border flex justify-center"
                >
                  <div className=" relative justify-center mt-2">
                    <div className="absolute flex top-0 right-0 p-3 space-x-1"></div>
                    <span className="absolute -left-4 -top-8 bg-green-500 flex justify-center items-center rounded-full w-12 h-12 text-gray-50 font-bold">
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
                          strokeWidth={2}
                          d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                        />
                      </svg>
                    </span>
                    <div className="pl-8 pr-4 font-bold text-lg mb-2">
                      Auto-Reader
                    </div>
                    <p className="pl-8 pr-4 mb-6 text-sm">
                      Use the AI to read your content out loud to seehow it says
                      sounds
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </ReactSplit>
        </div>
      </div>
    </Layout>
  );
};

export default PlainTextPage;
