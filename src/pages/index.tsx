import { NextPage, GetStaticProps } from 'next';

import SEO from 'components/home/SEO';
import HeroSection from 'components/home/HeroSection';
import BlogSection from 'components/home/BlogSection';
import Layout from 'components/home/Layout';
import FeatureSection from 'components/home/FeatureSection';
import StepsSection from 'components/home/StepsSection';
import TeamSection from 'components/home/TeamSection';
import PricingSection from 'components/home/PricingSection';
import { HomeAttributes } from 'interfaces/home';

interface Props {
  content: { attributes: HomeAttributes };
}

const HomePage: NextPage<Props> = ({ content }) => {
  const { attributes } = content;

  return (
    <>
      <SEO />
      <Layout>
        <div className="m-auto max-w-7xl">
          <section className="relative w-full px-8 text-gray-700 bg-white body-font">
            <div className="container flex flex-col flex-wrap items-center justify-between py-5 mx-auto md:flex-row max-w-7xl">
              <a
                href="#_"
                className="relative z-10 flex items-center w-auto text-2xl font-extrabold leading-none text-black select-none"
              >
                tails.
              </a>

              <nav className="top-0 left-0 z-0 flex items-center justify-center w-full h-full py-5 -ml-0 space-x-5 text-base md:-ml-5 md:py-0 md:absolute">
                <a
                  href="#_"
                  className="relative font-medium leading-6 text-gray-600 transition duration-150 ease-out hover:text-gray-900"
                  x-data="{ hover: false }"
                >
                  <span className="block">Home</span>
                  <span className="absolute bottom-0 left-0 inline-block w-full h-0.5 -mb-1 overflow-hidden">
                    <span
                      x-show="hover"
                      className="absolute inset-0 inline-block w-full h-1 h-full transform bg-gray-900"
                      style={{ display: 'none' }}
                    ></span>
                  </span>
                </a>
                <a
                  href="#_"
                  className="relative font-medium leading-6 text-gray-600 transition duration-150 ease-out hover:text-gray-900"
                  x-data="{ hover: false }"
                >
                  <span className="block">Features</span>
                  <span className="absolute bottom-0 left-0 inline-block w-full h-0.5 -mb-1 overflow-hidden">
                    <span
                      x-show="hover"
                      className="absolute inset-0 inline-block w-full h-1 h-full transform bg-gray-900"
                      style={{ display: 'none' }}
                    ></span>
                  </span>
                </a>
                <a
                  href="#_"
                  className="relative font-medium leading-6 text-gray-600 transition duration-150 ease-out hover:text-gray-900"
                  x-data="{ hover: false }"
                >
                  <span className="block">Pricing</span>
                  <span className="absolute bottom-0 left-0 inline-block w-full h-0.5 -mb-1 overflow-hidden">
                    <span
                      x-show="hover"
                      className="absolute inset-0 inline-block w-full h-1 h-full transform bg-gray-900"
                      style={{ display: 'none' }}
                    ></span>
                  </span>
                </a>
                <a
                  href="#_"
                  className="relative font-medium leading-6 text-gray-600 transition duration-150 ease-out hover:text-gray-900"
                  x-data="{ hover: false }"
                >
                  <span className="block">Blog</span>
                  <span className="absolute bottom-0 left-0 inline-block w-full h-0.5 -mb-1 overflow-hidden">
                    <span
                      x-show="hover"
                      className="absolute inset-0 inline-block w-full h-1 h-full transform bg-gray-900"
                      style={{ display: 'none' }}
                    ></span>
                  </span>
                </a>
              </nav>

              <div className="relative z-10 inline-flex items-center space-x-3 md:ml-5 lg:justify-end">
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-4 py-2 text-base font-medium leading-6 text-gray-600 whitespace-no-wrap bg-white border border-gray-200 shadow-sm hover:bg-gray-50 focus:outline-none focus:shadow-none rounded-full"
                >
                  Sign in
                </a>
                <span className="inline-flex rounded-md shadow-sm">
                  <a
                    href="#"
                    className="inline-flex items-center justify-center px-4 py-2 text-base font-medium leading-6 text-white whitespace-no-wrap bg-indigo-700 border border-indigo-800 shadow-sm hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 rounded-full"
                  >
                    Sign up
                  </a>
                </span>
              </div>
            </div>
          </section>

          {/* Separation */}
          <section className="pt-24 bg-white">
            <div className="px-12 mx-auto max-w-7xl">
              <div className="w-full mx-auto text-left md:w-11/12 xl:w-9/12 md:text-center">
                <h1 className="mb-8 text-4xl font-extrabold leading-none tracking-normal text-gray-900 md:text-6xl md:tracking-tight">
                  <span className="">Start</span>{' '}
                  <span className="block w-full py-2 text-transparent bg-clip-text leading-12 bg-gradient-to-r from-indigo-700 to-purple-500 lg:inline">
                    saving time
                  </span>{' '}
                  <span className="">with Buzzdoc Analysis 🚀</span>
                </h1>
                <p className="px-0 mb-8 text-lg text-gray-600 md:text-xl lg:px-24">
                  Make life easier by using advanced AI tools to help analyse
                  your documents faster and efficiently.
                </p>
                <div className="mb-4 space-x-0 md:space-x-2 md:mb-8">
                  <a
                    href="#_"
                    className="inline-flex items-center justify-center w-full px-6 py-3 mb-2 text-lg text-white bg-indigo-700 sm:w-auto sm:mb-0 rounded-full"
                  >
                    Get Started
                    <svg
                      className="w-4 h-4 ml-1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </a>
                  <a
                    href="#_"
                    className="inline-flex items-center justify-center w-full px-6 py-3 mb-2 text-lg bg-gray-100 sm:w-auto sm:mb-0 rounded-full"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      ></path>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="w-full mx-auto mt-20 text-center md:w-10/12">
                <div className="relative z-0 w-full mt-8">
                  <div className="relative overflow-hidden shadow-2xl">
                    <div className="flex items-center flex-none px-4 bg-indigo-700 rounded-b-none h-11 rounded-3xl">
                      <div className="flex space-x-1.5">
                        <div className="w-3 h-3 border-2 border-white rounded-full"></div>
                        <div className="w-3 h-3 border-2 border-white rounded-full"></div>
                        <div className="w-3 h-3 border-2 border-white rounded-full"></div>
                      </div>
                    </div>
                    <img
                      src="https://cdn.devdojo.com/images/march2021/green-dashboard.jpg"
                      className=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Separation */}
          <section className="pt-20 pb-32 bg-white">
            <div className="max-w-4xl px-20 mx-auto">
              <h2 className="mb-1 text-3xl font-extrabold leading-tight text-gray-900">
                Honestly, is the traditional way of analyzing documents really
                the most effective option?
              </h2>
              <div className="grid grid-cols-1 mt-16 sm:grid-cols-2 md:grid-cols-3 gap-x-10 lg:gap-x-16 gap-y-20">
                <div className="">
                  <svg
                    className="hidden"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                      className=""
                    ></path>
                  </svg>
                  <h3 className="mt-4 mb-2 text-base font-semibold leading-tight text-gray-900 lg:text-lg">
                    ❌ Too much time
                  </h3>
                  <p className="text-sm text-gray-500 lg:text-base">
                    You can often spend hours doing repetive tasks, without
                    actually undertanding your document.
                  </p>
                </div>

                <div className="">
                  <svg
                    className="w-10 h-10 text-indigo-700 hidden"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      className=""
                    ></path>
                  </svg>
                  <h3 className="mt-4 mb-2 text-base font-semibold leading-tight text-gray-900 lg:text-lg">
                    ❌ More complexity
                  </h3>
                  <p className="text-sm text-gray-500 lg:text-base">
                    Other document analysis software may often become too
                    complex and may fail to offer core features that are needed
                    to analyse your document
                  </p>
                </div>

                <div className="">
                  <svg
                    className="hidden"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      className="hidden"
                    ></path>
                  </svg>
                  <h3 className="mt-4 mb-2 text-base font-semibold leading-tight text-gray-900 lg:text-lg">
                    ❌ More manual work
                  </h3>
                  <p className="text-sm text-gray-500 lg:text-base">
                    Other solutions may often fail to solve the number one
                    problem which is excessive manual work.{' '}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Separation */}
          <section className="py-20 bg-white">
            <div className="flex flex-col px-8 mx-auto space-y-12 max-w-7xl xl:px-12">
              <div className="relative">
                <h2 className="w-full text-3xl font-bold text-center sm:text-4xl md:text-5xl">
                  There is a better way to do it
                </h2>
                <p className="w-full py-8 mx-auto -mt-2 text-lg text-center text-gray-700 intro sm:max-w-3xl">
                  Our AI powered analysis software will decrease your manual
                  work time by at least 55%. It is time to let AI do all the
                  hard work
                </p>
              </div>
              <div className="flex flex-col mb-8 animated fadeIn sm:flex-row">
                <div className="flex items-center mb-8 sm:w-1/2 md:w-5/12 sm:order-last">
                  <img
                    className="shadow-xl rounded-3xl"
                    src="https://cdn.devdojo.com/images/december2020/dashboard-011.png"
                    alt=""
                  />
                </div>
                <div className="flex flex-col justify-center mt-5 mb-8 md:mt-0 sm:w-1/2 md:w-7/12 sm:pr-16">
                  <p className="mb-2 text-sm font-semibold leading-none text-left text-indigo-700 uppercase">
                    Know your Info
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-left md:text-4xl">
                    Summarization
                  </h3>
                  <p className="mt-5 text-lg text-gray-700 text md:text-left">
                    With the power of AI, you can now summarize any piece of
                    text with the click of a button.
                  </p>
                </div>
              </div>
              <div className="flex flex-col mb-8 animated fadeIn sm:flex-row">
                <div className="flex items-center mb-8 sm:w-1/2 md:w-5/12">
                  <img
                    className="shadow-xl rounded-3xl"
                    src="https://cdn.devdojo.com/images/december2020/dashboard-04.png"
                    alt=""
                  />
                </div>
                <div className="flex flex-col justify-center mt-5 mb-8 md:mt-0 sm:w-1/2 md:w-7/12 sm:pl-16">
                  <p className="mb-2 text-sm font-semibold leading-none text-left text-indigo-700 uppercase">
                    Understand your data
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-left md:text-4xl">
                    Explanation
                  </h3>
                  <p className="mt-5 text-lg text-gray-700 text md:text-left">
                    Let the AI explain difficult subjects in a way that even a 7
                    year-old could understand.
                  </p>
                </div>
              </div>
              <div className="flex flex-col mb-8 animated fadeIn sm:flex-row">
                <div className="flex items-center mb-8 sm:w-1/2 md:w-5/12 sm:order-last">
                  <img
                    className="shadow-xl rounded-3xl"
                    src="https://cdn.devdojo.com/images/december2020/dashboard-03.png"
                    alt=""
                  />
                </div>
                <div className="flex flex-col justify-center mt-5 mb-8 md:mt-0 sm:w-1/2 md:w-7/12 sm:pr-16">
                  <p className="mb-2 text-sm font-semibold leading-none text-left text-indigo-700 uppercase">
                    Group your Info
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-left md:text-4xl">
                    Keyword Extraction
                  </h3>
                  <p className="mt-5 text-lg text-gray-700 text md:text-left">
                    With Buzzdoc, you can quickly group and identify the core
                    subject of any given text, using the AI software.{' '}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Separation */}
          <section className="relative w-full py-20 bg-white">
            <div
              className="absolute inset-0 w-full h-full bg-cover opacity-20"
              style={{
                backgroundImage:
                  "url('https://cdn.devdojo.com/images/september2021/mesh-bg.jpeg')",
              }}
            ></div>
            <div className="px-12 mx-auto text-sm max-w-7xl md:text-base">
              <div className="flex flex-col w-full pb-10">
                <h2 className="flex items-center justify-center text-3xl font-semibold md:text-5xl">
                  Simple, Transparent Pricing
                </h2>
                <p className="block mt-2 text-sm text-center text-gray-500 sm:text-base">
                  Pricing created to fit the needs of any company
                </p>
              </div>
              <div className="grid gap-5 lg:grid-cols-3 xl:gap-8">
                <div className="relative flex flex-col h-full px-6 py-8 bg-white border shadow-sm border-gray-50 lg:border-white rounded-3xl bg-opacity-30">
                  <div className="mb-8">
                    <h3 className="block mb-2 text-sm font-medium tracking-widest uppercase">
                      Starter
                    </h3>
                    <h2 className="flex items-center text-5xl leading-none">
                      <span className="">$0</span>
                      <span className="ml-1 text-lg font-normal">/mo</span>
                    </h2>
                  </div>
                  <nav className="mb-8 space-y-4">
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                            className=""
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">5 Credits</span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">1 User Accounts</span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">
                        100 words per AI feature
                      </span>
                    </li>
                  </nav>
                  <div className="flex flex-col mt-auto">
                    <button className="relative inline-flex items-center justify-center h-auto px-4 py-3 text-sm font-medium transition-colors bg-white rounded-full sm:text-base sm:px-6 focus:outline-none">
                      Get Started
                    </button>
                    <p className="w-full mt-3 text-xs text-center text-gray-400">
                      Signup and gain premium access
                    </p>
                  </div>
                </div>
                <div className="relative flex flex-col h-full px-6 py-8 overflow-hidden bg-white border shadow-sm border-gray-50 lg:border-white rounded-3xl bg-opacity-30">
                  <span className="absolute z-10 px-3 py-1 text-xs tracking-wide text-white bg-blue-600 rounded-full right-3 top-3">
                    POPULAR
                  </span>
                  <div className="mb-8">
                    <h3 className="block mb-2 text-sm font-medium tracking-widest uppercase">
                      Basic
                    </h3>
                    <h2 className="flex items-center text-5xl leading-none">
                      <span className="">$7</span>
                      <span className="ml-1 text-lg font-normal">/mo</span>
                    </h2>
                  </div>
                  <nav className="mb-8 space-y-4">
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">10 Credits</span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                            className=""
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">5 User Accounts</span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">
                        500 words per AI feature
                      </span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">
                        2000 letters per AI feature
                      </span>
                    </li>
                  </nav>
                  <div className="flex flex-col mt-auto">
                    <button className="relative inline-flex items-center justify-center h-auto px-4 py-3 text-sm font-medium text-white transition-colors bg-blue-600 rounded-full sm:text-base sm:px-6 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600">
                      Subscribe
                    </button>
                    <p className="w-full mt-3 text-xs text-center text-gray-400">
                      Signup and gain premium access
                    </p>
                  </div>
                </div>
                <div className="relative flex flex-col h-full px-6 py-8 overflow-hidden bg-white border shadow-sm border-gray-50 lg:border-white rounded-3xl bg-opacity-30">
                  <div className="mb-8">
                    <h3 className="block mb-2 text-sm font-medium tracking-widest uppercase">
                      Plus
                    </h3>
                    <h2 className="flex items-center text-5xl leading-none">
                      <span className="">$25</span>
                      <span className="ml-1 text-lg font-normal">/mo</span>
                    </h2>
                  </div>
                  <nav className="mb-8 space-y-4">
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">Unlimited Credits</span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">
                        Unlimited User Accounts
                      </span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                            className=""
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">
                        1000 words per AI feature
                      </span>
                    </li>
                    <li className="flex items-center">
                      <span className="inline-flex flex-shrink-0 mr-4 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                      <span className="text-gray-500">
                        4000 letters per AI feature
                      </span>
                    </li>
                  </nav>
                  <div className="flex flex-col mt-auto">
                    <button className="relative inline-flex items-center justify-center h-auto px-4 py-3 text-sm font-medium transition-colors bg-white rounded-full sm:text-base sm:px-6 focus:outline-none">
                      Subscribe
                    </button>
                    <p className="w-full mt-3 text-xs text-center text-gray-400">
                      Signup and gain premium access
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Separation */}
          <section className="bg-white">
            <div className="px-8 py-8 mx-auto max-w-7xl">
              <div className="relative px-6 py-10 overflow-hidden border border-indigo-200 lg:p-16 lg:flex lg:flex-col lg:items-center lg:justify-between rounded-3xl">
                <div className="absolute top-0 left-0 z-10 hidden h-full p-4 mt-1 ml-3 -mt-4 -ml-4 transform -rotate-90 lg:block">
                  <svg
                    className="w-auto h-full fill-current text-indigo-100"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 390 390"
                  >
                    <defs></defs>
                    <g fill-rule="nonzero">
                      <circle cx="10" cy="10" r="9.5"></circle>
                      <circle cx="47" cy="10" r="9.5"></circle>
                      <circle cx="84" cy="10" r="9.5"></circle>
                      <circle cx="121" cy="10" r="9.5"></circle>
                      <circle cx="158" cy="10" r="9.5"></circle>
                      <circle cx="195" cy="10" r="9.5"></circle>
                      <circle cx="232" cy="10" r="9.5"></circle>
                      <circle cx="269" cy="10" r="9.5"></circle>
                      <circle cx="306" cy="10" r="9.5"></circle>
                      <circle cx="343" cy="10" r="9.5"></circle>
                      <circle cx="380" cy="10" r="9.5"></circle>
                      <circle cx="47" cy="47" r="9.5"></circle>
                      <circle cx="84" cy="47" r="9.5"></circle>
                      <circle cx="121" cy="47" r="9.5"></circle>
                      <circle cx="158" cy="47" r="9.5"></circle>
                      <circle cx="195" cy="47" r="9.5"></circle>
                      <circle cx="232" cy="47" r="9.5"></circle>
                      <circle cx="269" cy="47" r="9.5"></circle>
                      <circle cx="306" cy="47" r="9.5"></circle>
                      <circle cx="343" cy="47" r="9.5"></circle>
                      <circle cx="380" cy="47" r="9.5"></circle>
                      <circle cx="84" cy="84" r="9.5"></circle>
                      <circle cx="121" cy="84" r="9.5"></circle>
                      <circle cx="158" cy="84" r="9.5"></circle>
                      <circle cx="195" cy="84" r="9.5"></circle>
                      <circle cx="232" cy="84" r="9.5"></circle>
                      <circle cx="269" cy="84" r="9.5"></circle>
                      <circle cx="306" cy="84" r="9.5"></circle>
                      <circle cx="343" cy="84" r="9.5"></circle>
                      <circle cx="380" cy="84" r="9.5"></circle>
                      <circle cx="121" cy="121" r="9.5"></circle>
                      <circle cx="158" cy="121" r="9.5"></circle>
                      <circle cx="195" cy="121" r="9.5"></circle>
                      <circle cx="232" cy="121" r="9.5"></circle>
                      <circle cx="269" cy="121" r="9.5"></circle>
                      <circle cx="306" cy="121" r="9.5"></circle>
                      <circle cx="343" cy="121" r="9.5"></circle>
                      <circle cx="380" cy="121" r="9.5"></circle>
                      <circle cx="158" cy="158" r="9.5"></circle>
                      <circle cx="195" cy="158" r="9.5"></circle>
                      <circle cx="232" cy="158" r="9.5"></circle>
                      <circle cx="269" cy="158" r="9.5"></circle>
                      <circle cx="306" cy="158" r="9.5"></circle>
                      <circle cx="343" cy="158" r="9.5"></circle>
                      <circle cx="380" cy="158" r="9.5"></circle>
                      <circle cx="195" cy="195" r="9.5"></circle>
                      <circle cx="232" cy="195" r="9.5"></circle>
                      <circle cx="269" cy="195" r="9.5"></circle>
                      <circle cx="306" cy="195" r="9.5"></circle>
                      <circle cx="343" cy="195" r="9.5"></circle>
                      <circle cx="380" cy="195" r="9.5"></circle>
                      <circle cx="232" cy="232" r="9.5"></circle>
                      <circle cx="269" cy="232" r="9.5"></circle>
                      <circle cx="306" cy="232" r="9.5"></circle>
                      <circle cx="343" cy="232" r="9.5"></circle>
                      <circle cx="380" cy="232" r="9.5"></circle>
                      <circle cx="269" cy="269" r="9.5"></circle>
                      <circle cx="306" cy="269" r="9.5"></circle>
                      <circle cx="343" cy="269" r="9.5"></circle>
                      <circle cx="380" cy="269" r="9.5"></circle>
                      <circle cx="306" cy="306" r="9.5"></circle>
                      <circle cx="343" cy="306" r="9.5"></circle>
                      <circle cx="380" cy="306" r="9.5"></circle>
                      <circle cx="343" cy="343" r="9.5"></circle>
                      <circle cx="380" cy="343" r="9.5"></circle>
                      <circle cx="380" cy="380" r="9.5"></circle>
                    </g>
                  </svg>
                </div>

                <div className="absolute bottom-0 right-0 z-10 hidden h-full p-4 mt-1 ml-3 -mb-4 -mr-4 transform rotate-90 md:block">
                  <svg
                    className="w-auto h-full fill-current text-indigo-100"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 390 390"
                  >
                    <defs></defs>
                    <g fill-rule="nonzero">
                      <circle cx="10" cy="10" r="9.5"></circle>
                      <circle cx="47" cy="10" r="9.5"></circle>
                      <circle cx="84" cy="10" r="9.5"></circle>
                      <circle cx="121" cy="10" r="9.5"></circle>
                      <circle cx="158" cy="10" r="9.5"></circle>
                      <circle cx="195" cy="10" r="9.5"></circle>
                      <circle cx="232" cy="10" r="9.5"></circle>
                      <circle cx="269" cy="10" r="9.5"></circle>
                      <circle cx="306" cy="10" r="9.5"></circle>
                      <circle cx="343" cy="10" r="9.5"></circle>
                      <circle cx="380" cy="10" r="9.5"></circle>
                      <circle cx="47" cy="47" r="9.5"></circle>
                      <circle cx="84" cy="47" r="9.5"></circle>
                      <circle cx="121" cy="47" r="9.5"></circle>
                      <circle cx="158" cy="47" r="9.5"></circle>
                      <circle cx="195" cy="47" r="9.5"></circle>
                      <circle cx="232" cy="47" r="9.5"></circle>
                      <circle cx="269" cy="47" r="9.5"></circle>
                      <circle cx="306" cy="47" r="9.5"></circle>
                      <circle cx="343" cy="47" r="9.5"></circle>
                      <circle cx="380" cy="47" r="9.5"></circle>
                      <circle cx="84" cy="84" r="9.5"></circle>
                      <circle cx="121" cy="84" r="9.5"></circle>
                      <circle cx="158" cy="84" r="9.5" className=""></circle>
                      <circle cx="195" cy="84" r="9.5"></circle>
                      <circle cx="232" cy="84" r="9.5"></circle>
                      <circle cx="269" cy="84" r="9.5"></circle>
                      <circle cx="306" cy="84" r="9.5"></circle>
                      <circle cx="343" cy="84" r="9.5"></circle>
                      <circle cx="380" cy="84" r="9.5"></circle>
                      <circle cx="121" cy="121" r="9.5"></circle>
                      <circle cx="158" cy="121" r="9.5"></circle>
                      <circle cx="195" cy="121" r="9.5"></circle>
                      <circle cx="232" cy="121" r="9.5"></circle>
                      <circle cx="269" cy="121" r="9.5"></circle>
                      <circle cx="306" cy="121" r="9.5"></circle>
                      <circle cx="343" cy="121" r="9.5"></circle>
                      <circle cx="380" cy="121" r="9.5"></circle>
                      <circle cx="158" cy="158" r="9.5"></circle>
                      <circle cx="195" cy="158" r="9.5"></circle>
                      <circle cx="232" cy="158" r="9.5" className=""></circle>
                      <circle cx="269" cy="158" r="9.5"></circle>
                      <circle cx="306" cy="158" r="9.5"></circle>
                      <circle cx="343" cy="158" r="9.5"></circle>
                      <circle cx="380" cy="158" r="9.5"></circle>
                      <circle cx="195" cy="195" r="9.5"></circle>
                      <circle cx="232" cy="195" r="9.5" className=""></circle>
                      <circle cx="269" cy="195" r="9.5"></circle>
                      <circle cx="306" cy="195" r="9.5"></circle>
                      <circle cx="343" cy="195" r="9.5"></circle>
                      <circle cx="380" cy="195" r="9.5"></circle>
                      <circle cx="232" cy="232" r="9.5"></circle>
                      <circle cx="269" cy="232" r="9.5"></circle>
                      <circle cx="306" cy="232" r="9.5"></circle>
                      <circle cx="343" cy="232" r="9.5"></circle>
                      <circle cx="380" cy="232" r="9.5"></circle>
                      <circle cx="269" cy="269" r="9.5"></circle>
                      <circle cx="306" cy="269" r="9.5" className=""></circle>
                      <circle cx="343" cy="269" r="9.5"></circle>
                      <circle cx="380" cy="269" r="9.5"></circle>
                      <circle cx="306" cy="306" r="9.5"></circle>
                      <circle cx="343" cy="306" r="9.5"></circle>
                      <circle cx="380" cy="306" r="9.5"></circle>
                      <circle cx="343" cy="343" r="9.5"></circle>
                      <circle cx="380" cy="343" r="9.5"></circle>
                      <circle cx="380" cy="380" r="9.5"></circle>
                    </g>
                  </svg>
                </div>

                <h3 className="relative z-20 mb-4 -mt-1 text-4xl font-bold text-blue-900">
                  Getting Started is Easy...
                </h3>
                <p className="relative z-20 mb-6 text-lg text-indigo-700">
                  Are you ready to start analyzing documents faster?
                </p>
                <div className="relative z-20 flex flex-col items-center w-full space-y-5 md:space-x-5 md:space-y-0 md:flex-row md:w-auto lg:flex-shrink-0 md:px-0">
                  <a
                    href="#_"
                    className="block w-full px-5 py-3 text-base font-medium leading-6 text-center text-white transition duration-150 ease-in-out bg-indigo-700 md:inline-flex md:shadow-sm md:w-auto hover:bg-indigo-600 focus:outline-none focus:shadow-outline rounded-full"
                  >
                    Try for Free
                  </a>
                  <a
                    href="#_"
                    className="block w-full px-5 py-3 text-base font-medium leading-6 text-center text-indigo-700 transition duration-150 ease-in-out bg-indigo-200 md:inline-flex md:shadow-sm md:w-auto hover:bg-indigo-100 focus:outline-none focus:shadow-outline rounded-full hidden"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Separation */}
          <section className="box-border pt-5 leading-7 text-gray-900 bg-white border-0 border-gray-200 border-solid pb-7">
            <div className="box-border px-4 mx-auto border-solid md:px-6 lg:px-8 max-w-7xl">
              <div className="relative flex flex-col items-start justify-between leading-7 text-gray-900 border-0 border-gray-200 md:flex-row md:items-center">
                <a
                  href="#_"
                  className="left-0 flex items-center justify-center order-first w-full mb-4 font-medium text-gray-900 md:justify-start md:absolute md:w-64 lg:order-none lg:w-auto title-font lg:items-center lg:justify-center md:mb-0"
                >
                  <span className="text-xl font-black leading-none text-gray-900 select-none logo">
                    tails<span className="text-indigo-600">.</span>
                  </span>
                </a>
                <ul className="box-border flex mx-auto my-6 space-x-6">
                  <li className="relative mt-2 leading-7 text-left text-gray-900 border-0 border-gray-200 md:border-b-0 md:mt-0">
                    <a
                      href="#_"
                      className="box-border items-center block w-full px-4 text-base font-normal leading-normal text-gray-900 no-underline border-solid cursor-pointer hover:text-blue-600 focus-within:text-blue-700 sm:px-0 sm:text-left"
                    >
                      Home
                    </a>
                  </li>
                  <li className="relative mt-2 leading-7 text-left text-gray-900 border-0 border-gray-200 md:border-b-0 md:mt-0">
                    <a
                      href="#_"
                      className="box-border items-center block w-full px-4 text-base font-normal leading-normal text-gray-900 no-underline border-solid cursor-pointer hover:text-blue-600 focus-within:text-blue-700 sm:px-0 sm:text-left"
                    >
                      Features
                    </a>
                  </li>
                  <li className="relative mt-2 leading-7 text-left text-gray-900 border-0 border-gray-200 md:border-b-0 md:mt-0">
                    <a
                      href="#_"
                      className="box-border items-center block w-full px-4 text-base font-normal leading-normal text-gray-900 no-underline border-solid cursor-pointer hover:text-blue-600 focus-within:text-blue-700 sm:px-0 sm:text-left"
                    >
                      Pricing
                    </a>
                  </li>
                  <li className="relative mt-2 leading-7 text-left text-gray-900 border-0 border-gray-200 md:border-b-0 md:mt-0">
                    <a
                      href="#_"
                      className="box-border items-center block w-full px-4 text-base font-normal leading-normal text-gray-900 no-underline border-solid cursor-pointer hover:text-blue-600 focus-within:text-blue-700 sm:px-0 sm:text-left"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
                <div className="box-border right-0 flex justify-center w-full mt-4 space-x-3 border-solid md:w-auto md:justify-end md:absolute md:mt-0 hidden">
                  <a
                    href="#_"
                    className="inline-flex items-center leading-7 text-gray-900 no-underline border-0 border-gray-200 cursor-pointer hover:text-blue-700 focus-within:text-blue-700"
                  >
                    <svg
                      className="w-7 h-7"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      fill="none"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M0 0h24v24H0z" stroke="none"></path>
                      <path
                        d="M7 10v4h3v7h4v-7h3l1-4h-4V8a1 1 0 011-1h3V3h-3a5 5 0 00-5 5v2H7"
                        className=""
                      ></path>
                    </svg>
                  </a>
                  <a
                    href="#_"
                    className="inline-flex items-center leading-7 text-gray-900 no-underline border-0 border-gray-200 cursor-pointer hover:text-blue-700 focus-within:text-blue-700"
                  >
                    <svg
                      className="w-7 h-7"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      fill="none"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M0 0h24v24H0z" stroke="none"></path>
                      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path>
                    </svg>
                  </a>
                  <a
                    href="#_"
                    className="inline-flex items-center leading-7 text-gray-900 no-underline border-0 border-gray-200 cursor-pointer hover:text-blue-700 focus-within:text-blue-700"
                  >
                    <svg
                      className="w-7 h-7"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      fill="none"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M0 0h24v24H0z" stroke="none"></path>
                      <circle cx="12" cy="12" r="9"></circle>
                      <path
                        d="M9 3.6c5 6 7 10.5 7.5 16.2M6.4 19c3.5-3.5 6-6.5 14.5-6.4M3.1 10.75c5 0 9.814-.38 15.314-5"
                        className=""
                      ></path>
                    </svg>
                  </a>
                  <a
                    href="#_"
                    className="inline-flex items-center leading-7 text-gray-900 no-underline border-0 border-gray-200 cursor-pointer hover:text-blue-700 focus-within:text-blue-700"
                  >
                    <svg
                      className="w-8 h-8"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      fill="none"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M0 0h24v24H0z" stroke="none"></path>
                      <rect x="4" y="4" width="16" height="16" rx="4"></rect>
                      <circle cx="12" cy="12" r="3"></circle>
                      <path d="M16.5 7.5v.001"></path>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="pt-4 mt-4 leading-7 text-center text-gray-600 border-t border-gray-200 md:mt-5 md:pt-5 md:mt-6 md:pt-6">
                <p className="box-border mt-0 text-sm border-0 border-solid">
                  © 2021 Buzzdoc. All Rights Reserved.
                </p>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const content = await import(`../content/pages/${'home'}.md`);

  return { props: { content: content.default } };
};

export default HomePage;
