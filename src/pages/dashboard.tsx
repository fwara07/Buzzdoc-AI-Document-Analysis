import { useRequireAuth } from 'hooks/useRequireAuth';
import Layout from 'components/dashboard/Layout';
import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { storage } from 'config/firebase';
import { createAnalysis, getAllUserAnalysis } from 'services/analysis';
import { useToast } from 'hooks/useToast';
import Link from 'next/link';
import { getPlan } from 'utils/getPlan';
import { useAuth } from 'hooks/useAuth';

const DashboardPage: React.FC = () => {
  const [userAnalysis, setUserAnalysis] = useState([]);
  const [renderModal, setRenderModal] = useState(false);
  const [name, setName] = useState('');
  const [pdfName, setPdfName] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(null);
  const [plan, setPlan] = useState('');
  const { user } = useRequireAuth();
  const { addToast } = useToast();
  const { updateUser } = useAuth();
  const { push } = useRouter();
  console.log(user);
  console.log(user);
  useEffect(() => {
    if (user?.uid) {
      getPlan(user).then((plan) => setPlan(plan));
      console.log(user);
      const nowDate = new Date();
      if (user?.subscription?.currentPeriodEnd) {
        const date = new Date(user.creationDate);
        date.setDate(date.getDate() + 30);
        if (nowDate >= date) {
          const data = { credits: 0 };
          updateUser({ id: user.uid, data });
        }
      } else {
        if (user?.lastUpdate) {
          const date = new Date(user.lastUpdate);
          date.setDate(date.getDate() + 30);
          if (nowDate >= date) {
            const data = { credits: 0, lastUpdate: new Date() };
            updateUser({ id: user.uid, data });
          }
        } else {
          const data = { credits: 0, lastUpdate: new Date() };
          updateUser({ id: user.uid, data });
        }
      }
      getAllUserAnalysis(user.uid).then((data) => {
        console.log(data);
        setUserAnalysis(data);
      });
    }
  }, [user?.uid]);

  if (!user) {
    return null;
  }

  const handleUpload = (event) => {
    const pdf = event.target.files[0];
    console.log(pdf);
    const uploadTask = storage.ref(`docs/${pdf.name}`).put(pdf);
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        // Progress
        const progress = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        setProgress(progress);
      },
      (error) => {
        // Error
        console.log(error);
      },
      () => {
        // Complete
        storage
          .ref(`docs`)
          .child(pdf.name)
          .getDownloadURL()
          .then((url) => {
            setPdfName(pdf.name);
            setPdfUrl(url);
            console.log(url);
          });
      }
    );
  };

  const handleName = (e) => {
    setName(e.target.value);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setRenderModal(false);
    setIsLoading(true);

    const data = { name: '', pdfUrl: '' };
    if (name != '') {
      data['name'] = name;
      if (pdfUrl) {
        data['pdfUrl'] = pdfUrl;
        const res = await createAnalysis({ name, pdfUrl });
        console.log(res);
        console.log(res);
        setIsLoading(false);
        if (res?.error) {
          console.error(res.error);
          addToast({
            title: 'Error',
            description: res.error.message,
            type: 'error',
          });
        } else {
          setName('');
          setPdfUrl('');
          setPdfName('');
          push(`pdf/analyze/${localStorage.getItem('analysisID')}`);
          localStorage.removeItem('analysisID');
          addToast({
            title: 'Analysis Started',
            description: 'You have successfully started a document analysis.',
            type: 'success',
          });
        }
      } else {
        addToast({
          title: 'No Title created',
          description: 'You must create a title to proceed.',
          type: 'error',
        });
      }
    } else {
      addToast({
        title: 'No pdf selected',
        description: 'You must selected a pdf to proceed.',
        type: 'error',
      });
    }
    if (
      localStorage.getItem('analysisID') !== null ||
      localStorage.getItem('analysisID') !== undefined
    ) {
      localStorage.removeItem('analysisID');
    }
  };

  const greetUser = () => {
    console.log(user);
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      return `Good morning, ${user.name}`;
    }
    if (currentHour < 18) {
      return `Good afternoon, ${user.name}`;
    }
    return `Good evening, ${user.name}`;
  };

  const getCredits = (analysis) => {
    console.log(analysis);
    let credits = 0;
    if (analysis.tools.summaries[0] !== null) {
      credits = credits + analysis.tools.summaries.length;
    }
    if (analysis.tools.explainations[0] !== null) {
      credits = credits + analysis.tools.explainations.length;
    }
    if (analysis.tools.keywords[0] !== null) {
      credits = credits + analysis.tools.keywords.length;
    }
    if (analysis.tools.hasOwnProperty('questions')) {
      if (analysis.tools.questions[0] !== null) {
        credits = credits + analysis.tools.questions.length;
      }
    }
    if (analysis.tools.notes[0] !== null) {
      credits = credits + analysis.tools.notes.length;
    }
    return credits;
  };

  const getDate = (date) => {
    const time = new Date(date);
    console.log(date);
    return time.toDateString();
  };

  const getMinutesSaved = (user) => {
    const credits = user.credits;
    if (credits == 0) {
      return 0;
    } else {
      if (plan === 'Standard') {
        return (credits * 1000) / 100;
      } else if (plan === 'Pro') {
        return (credits * 4500) / 100;
      } else {
        return (credits * 500) / 100;
      }
    }
  };

  const breadCrumbs = {
    back: {
      path: '/dashboard',
      text: 'Back',
    },
    first: {
      path: '/dashboard',
      text: 'Dashboard',
    },
  };

  return (
    <Layout>
      <div className="px-4 py-10 pb-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <header className="pb-4 pl-3 mb-6 border-b-2 border-gray-300 sm:py-6">
          {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
          <div className="mt-2 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-gray-800 sm:text-3xl sm:leading-9 sm:truncate">
                {greetUser()}
              </h2>
            </div>
          </div>
        </header>

        <div className="mx-auto">
          <div className="grid grid-cols-1 gap-5 mt-2 sm:grid-cols-2 lg:grid-cols-3">
            <div className="overflow-hidden bg-white rounded-lg shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-blue-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 w-0 ml-5">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Minutes Saved
                      </dt>
                      <dd>
                        <div className="text-lg font-bold text-gray-900">
                          {getMinutesSaved(user)}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            <div className="overflow-hidden bg-white rounded-lg shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-yellow-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      ></path>
                    </svg>
                  </div>
                  <div className="flex-1 w-0 ml-5">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Saved Analyis
                      </dt>
                      <dd>
                        <div className="text-lg font-bold text-gray-900">
                          {userAnalysis.length}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            <div className="overflow-hidden bg-white rounded-lg shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-green-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                  </div>
                  <div className="flex-1 w-0 ml-5">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Credits
                      </dt>
                      <dd>
                        <div className="text-lg font-bold text-gray-900">
                          {user.credits}/
                          {plan == 'Standard'
                            ? '150'
                            : plan == 'Pro'
                            ? '250'
                            : '10'}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-center justify-center h-auto mt-8 overflow-hidden bg-white rounded-lg shadow-md">
          <div className="">
            <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
              <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                  <div className="relative rounded-xl overflow-auto p-8">
                    <div className="grid grid-cols-2 gap-6 justify-items-stretch text-sm leading-6">
                      <button
                        onClick={() => setRenderModal(true)}
                        className="h-72 rounded-lg flex flex-col items-center text-gray-900 justify-center bg-gray-50 hover:bg-blue-200 shadow-lg"
                      >
                        <div className="font-semibold text-xl">Pdf Anaysis</div>
                        <p className="text-gray-700 px-12 py-2 text-sm">
                          Use a set of AI tools to quickly and efficiently
                          analyse pdf Documents.
                        </p>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-24 w-24 pt-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </button>
                      {renderModal ? (
                        <>
                          <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                            <div className="relative my-6 max-w-4xl w-96">
                              {/*content*/}
                              <div className="border rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                                {/*header*/}
                                <div className="flex items-start text-gray-900 justify-between p-5 border border-solid border-gray-200 rounded-lg">
                                  <h3 className="text-2xl font-semibold">
                                    Add a PDF Document
                                  </h3>
                                  <button
                                    className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                                    onClick={() => setRenderModal(false)}
                                  >
                                    <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                                      x
                                    </span>
                                  </button>
                                </div>
                                {/*body*/}
                                <div className="relative p-6 flex-auto">
                                  <form onSubmit={onSubmit}>
                                    <div className="p-3">
                                      <div className="mb-2">
                                        {' '}
                                        <span className="text-sm">
                                          Title
                                        </span>{' '}
                                        <input
                                          type="text"
                                          required
                                          value={name}
                                          onChange={handleName}
                                          className="h-12 px-3 w-full border-gray-200 border rounded focus:outline-none focus:border-gray-300"
                                        />{' '}
                                      </div>
                                      <div className="mb-2">
                                        {' '}
                                        <span>Attachments</span>
                                        <div className="relative h-40 rounded-lg border-dashed border-2 border-gray-200 bg-white flex justify-center items-center hover:cursor-pointer">
                                          <div className="absolute">
                                            <div className="flex flex-col items-center ">
                                              {' '}
                                              <i className="fa fa-cloud-upload fa-3x text-gray-200"></i>{' '}
                                              <span className="block text-gray-400 font-normal">
                                                Drag your file here
                                              </span>{' '}
                                              <span className="block text-gray-400 font-normal">
                                                or
                                              </span>{' '}
                                              <span className="block text-blue-400 font-normal">
                                                Browse file
                                              </span>{' '}
                                            </div>
                                          </div>{' '}
                                          <input
                                            type="file"
                                            className="h-full w-full opacity-0"
                                            accept=".pdf"
                                            name=""
                                            onChange={handleUpload}
                                            required
                                          />
                                        </div>
                                        <div className="flex justify-between items-center text-gray-400">
                                          {' '}
                                          <span>
                                            Accepted file type: (.pdf) only
                                          </span>{' '}
                                          <span className="flex items-center ">
                                            <i className="fa fa-lock mr-1"></i>{' '}
                                            secure
                                          </span>{' '}
                                        </div>
                                      </div>
                                      {pdfName !== '' && (
                                        <div className="my-4 flex justify-center items-center m-1 font-medium py-3 px-2 bg-white rounded-full text-orange-100 bg-white border border-blue-700 ">
                                          <div className="text-xs font-medium max-w-full flex-initial">
                                            {pdfName}
                                          </div>
                                        </div>
                                      )}
                                      <div className="mt-3 text-center pb-3">
                                        {' '}
                                        <button
                                          type="submit"
                                          disabled={
                                            pdfUrl === '' || isLoading
                                              ? true
                                              : false
                                          }
                                          className="h-12 text-lg w-32 bg-blue-600 rounded text-white hover:bg-blue-700"
                                        >
                                          {isLoading ? 'Loading...' : 'Start'}
                                        </button>{' '}
                                      </div>
                                    </div>
                                  </form>
                                </div>
                                {/*footer*/}
                                <div className="flex items-center justify-end p-6 border border-solid border-gray-200 rounded-b">
                                  <button
                                    className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                    type="button"
                                    onClick={() => setRenderModal(false)}
                                  >
                                    Close
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
                        </>
                      ) : null}
                      <button
                        onClick={() => {
                          push(`text/analyze/${Date.now()}`);
                        }}
                        className="h-72 rounded-lg flex flex-col items-center text-gray-900 justify-center bg-gray-50 hover:bg-blue-200 shadow-lg"
                      >
                        <div className="font-semibold text-xl">
                          Plain Text Analysis
                        </div>
                        <p className="text-gray-700 px-12 py-2 text-sm">
                          With a set of many AI tools, you can analyse any plain
                          text very easily.
                        </p>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-24 w-24 pt-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M4 6h16M4 12h16M4 18h7"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
