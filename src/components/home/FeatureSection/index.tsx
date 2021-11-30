import { Feature } from 'interfaces/home';
import { useState } from 'react';
import Features1 from './Features1';
import Features2 from './Features2';
import Features3 from './Features3';

interface Props {
  title: string;
  description: string;
  features: Feature[];
  version: number;
}

const FeatureSection: React.FC = () => {
  const [activeStatus, setActiveStatus] = useState(1);

  return (
    <section
      id="features"
      className="w-full bg-white pt-7 pb-7 md:pt-20 md:pb-24"
    >
      <div className="max-w-xl px-8 mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
        <div>
          <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-green-900 uppercase rounded-full bg-green-400">
            Our features
          </p>
        </div>
        <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
          <span className="relative inline-block">
            <svg
              viewBox="0 0 52 24"
              fill="currentColor"
              className="absolute top-0 left-0 z-0 hidden w-32 -mt-8 -ml-20 text-blue-gray-100 lg:w-32 lg:-ml-28 lg:-mt-10 sm:block"
            >
              <defs>
                <pattern
                  id="18302e52-9e2a-4c8e-9550-0cbb21b38e55"
                  x="0"
                  y="0"
                  width=".135"
                  height=".30"
                >
                  <circle cx="1" cy="1" r=".7" />
                </pattern>
              </defs>
              <rect
                fill="url(#18302e52-9e2a-4c8e-9550-0cbb21b38e55)"
                width="52"
                height="24"
              />
            </svg>
            <span className="relative">Analyzing</span>
          </span>{' '}
          documents has never been easier
        </h2>
        <p className="text-base text-gray-700 md:text-lg">
          With our advanced AI analysis tools, you can now analyse documents up
          to{' '}
          <span className="bg-blue-400 px-2 font-bold text-black rounded-lg">
            40%
          </span>{' '}
          faster than you would with other software.
        </p>
      </div>
      <div className="max-w-screen-xl p-4 bg-white dark:bg-gray-800 mx-auto px-4 sm:px-6 lg:px-8 relative py-26 lg:mt-20">
        <div className="relative">
          <div className="lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:gap-8 lg:items-center">
            <div className="lg:col-start-2 lg:max-w-2xl ml-auto pl-5">
              <p className="text-base leading-6 text-indigo-500 font-semibold uppercase">
                Fast and Efficient
              </p>
              <h4 className="mt-2 text-2xl leading-8 font-extrabold text-gray-900 dark:text-white sm:text-3xl sm:leading-9">
                Completly understand your document without having to read it
              </h4>
              <p className="mt-6 text-lg leading-6 text-gray-500 dark:text-gray-300">
                With the click of a button, you can use the following AI tools,
                to quickly and effeciently undertand your document.
              </p>
              <ul className="mt-10 md:grid md:grid-cols-2 gap-6">
                <li className="mt-6 lg:mt-0">
                  <div className="flex">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-800 dark:text-green-500 drark:bg-transparent">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </span>
                    <span className="ml-4 text-base leading-6 font-medium text-gray-500 dark:text-gray-200">
                      <span className="bg-indigo-400 px-2 py-1 font-bold text-white rounded-lg">
                        Simplify
                      </span>{' '}
                      text to a point where a 7 year old could understand
                    </span>
                  </div>
                </li>
                <li className="mt-6 lg:mt-0">
                  <div className="flex">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-800 dark:text-green-500 drark:bg-transparent">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </span>
                    <span className="ml-4 text-base leading-6 font-medium text-gray-500 dark:text-gray-200">
                      <span className="bg-indigo-400 py-1 px-2 font-bold text-white rounded-lg">
                        Summarize
                      </span>{' '}
                      any text
                    </span>
                  </div>
                </li>
                <li className="mt-6 lg:mt-0">
                  <div className="flex">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-800 dark:text-green-500 drark:bg-transparent">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </span>
                    <span className="ml-4 text-base leading-6 font-medium text-gray-500 dark:text-gray-200">
                      <span className="bg-indigo-400 py-1 px-2 font-bold text-white rounded-lg">
                        Raise Questions
                      </span>{' '}
                      to test your comprehension of your document
                    </span>
                  </div>
                </li>
                <li className="mt-6 lg:mt-0">
                  <div className="flex">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-800 dark:text-green-500 drark:bg-transparent">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </span>
                    <span className="ml-4 text-base leading-6 font-medium text-gray-500 dark:text-gray-200">
                      <span className="bg-indigo-400 py-1 px-2 font-bold text-white rounded-lg">
                        Extract
                      </span>{' '}
                      all the keywords
                    </span>
                  </div>
                </li>

                <li className="mt-6 lg:mt-0">
                  <div className="flex">
                    <span className="font-bold flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-gray-200 text-green-800 dark:text-green-500 drark:bg-transparent">
                      🚫
                    </span>
                    <span className="ml-4 text-base leading-6 font-medium text-gray-500 dark:text-gray-200">
                      Coming Soon: More AI tools, Document Converter, Generated
                      Report
                    </span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="mt-10 pr-6 lg:-mx-4 relative relative-20 lg:mt-0 lg:col-start-1">
              <div className="relative py-3 sm:max-w-xl sm:mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
                <div className="relative px-2 pt-2 pb-2 bg-white shadow-2xl sm:rounded-3xl sm:p-10">
                  <div>
                    <div className="sm:hidden relative mx-auto bg-white rounded">
                      <div className="absolute inset-0 m-auto mr-4 z-0 w-6 h-6">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="icon icon-tabler icon-tabler-selector"
                          width={24}
                          height={24}
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="#A0AEC0"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" />
                          <polyline points="8 9 12 5 16 9" />
                          <polyline points="16 15 12 19 8 15" />
                        </svg>
                      </div>
                      <select
                        aria-label="Selected tab"
                        onChange={(e) => {
                          setActiveStatus(Number(e.target.value));
                        }}
                        className="form-select block w-full p-3 border border-gray-300 rounded text-gray-600 appearance-none bg-transparent relative z-10"
                      >
                        <option value={1} className="text-sm text-gray-600">
                          Summarize{' '}
                        </option>
                        <option value={2} className="text-sm text-gray-600">
                          Explain{' '}
                        </option>
                        <option value={3} className="text-sm text-gray-600">
                          Keywords{' '}
                        </option>
                        <option value={4} className="text-sm text-gray-600">
                          Questions{' '}
                        </option>
                      </select>
                    </div>
                    <div className="xl:w-full xl:mx-0 hidden overflow-x-auto sm:block bg-white shadow rounded">
                      <ul className="flex border-b px-2">
                        <li
                          onClick={() => setActiveStatus(1)}
                          className={
                            activeStatus == 1
                              ? 'text-sm border-indigo-700 pt-3 rounded-t text-indigo-700 mr-12 flex-shrink-0'
                              : 'text-sm text-gray-600 py-3 flex items-center mr-12 hover:text-indigo-700 cursor-pointer flex-shrink-0'
                          }
                        >
                          <div className="flex items-center mb-3">
                            <span>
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
                                  strokeWidth={2}
                                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                              </svg>
                            </span>
                            <span className="ml-1 font-normal">Summarize</span>
                          </div>
                          {activeStatus == 1 && (
                            <div className="w-full h-1 bg-indigo-700 rounded-t-md" />
                          )}
                        </li>
                        <li
                          onClick={() => setActiveStatus(2)}
                          className={
                            activeStatus == 2
                              ? 'text-sm border-indigo-700 pt-3 rounded-t text-indigo-700 mr-12 flex-shrink-0'
                              : 'text-sm text-gray-600 py-3 flex items-center mr-12 hover:text-indigo-700 cursor-pointer flex-shrink-0'
                          }
                        >
                          <div className="flex items-center mb-3">
                            <span>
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
                                  strokeWidth={2}
                                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                                />
                              </svg>
                            </span>
                            <span className="ml-1 font-normal">Explain</span>
                          </div>
                          {activeStatus == 2 && (
                            <div className="w-full h-1 bg-indigo-700 rounded-t-md" />
                          )}
                        </li>
                        <li
                          onClick={() => setActiveStatus(3)}
                          className={
                            activeStatus == 3
                              ? 'text-sm border-indigo-700 pt-3 rounded-t text-indigo-700 mr-12 flex-shrink-0'
                              : 'text-sm text-gray-600 py-3 flex items-center mr-12 hover:text-indigo-700 cursor-pointer flex-shrink-0'
                          }
                        >
                          <div className="flex items-center mb-3">
                            <span>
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
                                  strokeWidth={2}
                                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                                />
                              </svg>
                            </span>
                            <span className="ml-1 font-normal">Keywords</span>
                          </div>
                          {activeStatus == 3 && (
                            <div className="w-full h-1 bg-indigo-700 rounded-t-md" />
                          )}
                        </li>
                        <li
                          onClick={() => setActiveStatus(4)}
                          className={
                            activeStatus == 4
                              ? 'text-sm border-indigo-700 pt-3 rounded-t text-indigo-700 mr-12 flex-shrink-0'
                              : 'text-sm text-gray-600 py-3 flex items-center mr-12 hover:text-indigo-700 cursor-pointer flex-shrink-0'
                          }
                        >
                          <div className="flex items-center mb-3">
                            <span>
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
                                  strokeWidth={2}
                                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                                />
                              </svg>
                            </span>
                            <span className="ml-1 font-normal">Questions</span>
                          </div>
                          {activeStatus == 4 && (
                            <div className="w-full h-1 bg-indigo-700 rounded-t-md" />
                          )}
                        </li>
                      </ul>
                    </div>
                  </div>
                  {/*  */}
                  {activeStatus === 1 ? (
                    <div>
                      <div className="mt-4 justify-self-center align-middle bg-white bg-opacity-50 font-medium rounded-lg my-2 text-gray-900 text-center shadow-xl overflow-hidden">
                        <div className="mx-4 my-4">
                          Should the Commission, upon consideration of a report,
                          believe that the report is inadequate or that the
                          Contractor is not complying with the verbalization of
                          work satisfactorily carrying out the work, the
                          Commission may withhold all or part of a scheduled
                          payment until the Contractor, in the opinion of the
                          Commission, has remedied the quandary causing the
                          withholding.
                        </div>
                      </div>
                      <div className="grid my-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 justify-self-center"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 13l-7 7-7-7m14-8l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      <div className="justify-self-center align-middle bg-green-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-center shadow-xl overflow-hidden">
                        <div className="mx-2 my-4">
                          The Commission can withhold payment if it believes
                          that the contractor is not doing the work
                          satisfactorily.
                        </div>
                      </div>
                    </div>
                  ) : activeStatus === 2 ? (
                    <div>
                      <div className="mt-4 justify-self-center align-middle bg-white bg-opacity-50 font-medium rounded-lg my-2 text-gray-900 text-center shadow-xl overflow-hidden">
                        <div className="mx-4 my-4">
                          Should the Commission, upon consideration of a report,
                          believe that the report is inadequate or that the
                          Contractor is not complying with the verbalization of
                          work satisfactorily carrying out the work, the
                          Commission may withhold all or part of a scheduled
                          payment until the Contractor, in the opinion of the
                          Commission, has remedied the quandary causing the
                          withholding.
                        </div>
                      </div>
                      <div className="grid my-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 justify-self-center"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 13l-7 7-7-7m14-8l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      <div className="justify-self-center align-middle bg-green-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-center shadow-xl overflow-hidden">
                        <div className="mx-2 my-4">
                          If you don&#39;t do a good job, we&#39;re not going to
                          pay you.
                        </div>
                      </div>
                    </div>
                  ) : activeStatus == 3 ? (
                    <div>
                      <div className="mt-4 justify-self-center align-middle bg-white bg-opacity-50 font-medium rounded-lg my-2 text-gray-900 text-center shadow-xl overflow-hidden">
                        <div className="mx-4 my-4">
                          Should the Commission, upon consideration of a report,
                          believe that the report is inadequate or that the
                          Contractor is not complying with the verbalization of
                          work satisfactorily carrying out the work, the
                          Commission may withhold all or part of a scheduled
                          payment until the Contractor, in the opinion of the
                          Commission, has remedied the quandary causing the
                          withholding.
                        </div>
                      </div>
                      <div className="grid my-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 justify-self-center"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 13l-7 7-7-7m14-8l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      <div className="justify-self-center align-middle bg-green-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-center shadow-xl overflow-hidden">
                        <div className="mx-2 my-4">
                          <ul className="list-disc list-inside">
                            <li>verbalization</li>
                            <li>withholding</li>
                            <li>scheduled payment</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="mt-4 justify-self-center align-middle bg-white bg-opacity-50 font-medium rounded-lg my-2 text-gray-900 text-center shadow-xl overflow-hidden">
                        <div className="mx-4 my-4">
                          Should the Commission, upon consideration of a report,
                          believe that the report is inadequate or that the
                          Contractor is not complying with the verbalization of
                          work satisfactorily carrying out the work, the
                          Commission may withhold all or part of a scheduled
                          payment until the Contractor, in the opinion of the
                          Commission, has remedied the quandary causing the
                          withholding.
                        </div>
                      </div>
                      <div className="grid my-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 justify-self-center"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 13l-7 7-7-7m14-8l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      <div className="justify-self-center align-middle bg-green-600 bg-opacity-50 font-medium rounded-lg my-2 text-gray-100 text-center shadow-xl overflow-hidden">
                        <div className="mx-2 my-4">
                          <ul className="list-decimal list-inside">
                            <li>What are the rights of the Commission?</li>
                            <li>What are the rights of the Contractor?</li>
                            <li>How can the Commission withhold payments?</li>
                            <li>
                              What are the possible repercussions for the
                              contractor?
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
