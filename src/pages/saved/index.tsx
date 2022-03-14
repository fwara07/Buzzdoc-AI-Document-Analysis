import React from 'react';
import { useRequireAuth } from 'hooks/useRequireAuth';
import Layout from 'components/dashboard/Layout';
import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import { useEffect, useState } from 'react';
import { getAllUserAnalysis } from 'services/analysis';
import { getPlan } from 'utils/getPlan';
import { useAuth } from 'hooks/useAuth';

const SavedPage = () => {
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
      path: '/saved',
      text: 'Saved Documents and Analysis',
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
                Saved Documents and analysis
              </h2>
            </div>
          </div>
        </header>
        <div className="content-center justify-center h-auto mt-8 overflow-hidden bg-white rounded-lg shadow-md">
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
                          xmlns="http:www.w3.org/2000/svg"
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
                    <div className="text-sm text-gray-900">{analysis.id}</div>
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
                      href={`/pdf/analyze/${analysis.id}?saved=true`}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Visit
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default SavedPage;
