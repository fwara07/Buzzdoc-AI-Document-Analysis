import { useRequireAuth } from 'hooks/useRequireAuth';
import Layout from 'components/dashboard/Layout';
import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getAllUserAnalysis } from 'services/analysis';
import Link from 'next/dist/client/link';
import { getPlan } from 'utils/getPlan';
import { useAuth } from 'hooks/useAuth';

const DashboardPage: React.FC = () => {
  const [userAnalysis, setUserAnalysis] = useState([]);
  const [plan, setPlan] = useState('');
  const { user } = useRequireAuth();
  const { updateUser } = useAuth();
  console.log(user);
  console.log(user);
  useEffect(() => {
    if (user?.uid) {
      getPlan(user).then((plan) => setPlan(plan));
      console.log(user);
      if (plan == 'Standard' || plan == 'Pro') {
        const date = new Date(user.creationDate);
        date.setDate(date.getDate() + 30);
        console.log(date);
        const nowDate = new Date();
        console.log(nowDate);
        if (nowDate >= date) {
          const data = { credits: 0 };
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
                  {userAnalysis.length === 0 ? (
                    <div className="flex flex-col content-center justify-center">
                      <div className="mt-20 mb-4 text-lg font-semibold text-center text-gray-900">
                        No document analysis has been started.
                      </div>
                      <div className=" mb-3 text-base font-normal text-center text-gray-900">
                        Click below to start a new analysis
                      </div>
                      <Link href="/analyse">
                        <button className="self-center mb-20 w-44 text-center h-12 text-lg w-32 border-blue-400 border-2 rounded text-gray-900 hover:text-white hover:bg-blue-600">
                          {'+ Create'}
                        </button>
                      </Link>
                    </div>
                  ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Name
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Id
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Credits
                          </th>
                          <th scope="col" className="relative px-6 py-3">
                            <span className="sr-only">Edit</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {userAnalysis.map((analysis) => (
                          <tr key={analysis.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10">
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
                                      d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                  </svg>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">
                                    {analysis.name}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {getDate(analysis.createdAt)}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {analysis.id}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800`}
                              >
                                {getCredits({ ...analysis })}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <a
                                href={`/analyse/${analysis.id}`}
                                className="text-indigo-600 hover:text-indigo-900"
                              >
                                Visit
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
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
