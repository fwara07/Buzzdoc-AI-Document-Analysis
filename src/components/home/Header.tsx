import Link from 'next/link';

const Header = (): JSX.Element => {
  return (
    // <header className="m-auto text-gray-700 body-font max-w-7xl">
    //   <div className="container flex flex-col flex-wrap items-center p-5 mx-auto md:flex-row">
    //     <Link href="/">
    //       <a className="flex items-center mb-4 font-medium text-gray-900 title-font md:mb-0">
    //         <img
    //           className="w-auto h-10 sm:h-12"
    //           src="/img/buzzdoclogofinal.png"
    //           alt="Buzzdoc Logo"
    //         />
    //       </a>
    //     </Link>
    //     <nav className="flex flex-wrap items-center justify-center text-base md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-400">
    //       <a
    //         href="#features"
    //         className="mr-5 text-base text-gray-600 hover:text-gray-800"
    //       >
    //         Features
    //       </a>
    //       <a
    //         href="#pricing"
    //         className="mr-5 text-base text-gray-600 hover:text-gray-800"
    //       >
    //         Pricing
    //       </a>
    //       <a
    //         href="#team"
    //         className="mr-5 text-base text-gray-600 hover:text-gray-800"
    //       >
    //         Team
    //       </a>
    //       <Link href="/blog">
    //         <a href="#" className="text-base text-gray-600 hover:text-gray-800">
    //           Blog
    //         </a>
    //       </Link>
    //     </nav>
    //     <div>
    //       <Link href="/login">
    //         <button className="inline-flex justify-center px-4 py-2 mt-4 mr-4 text-sm font-medium transition duration-150 ease-in-out bg-gray-200 border border-transparent rounded-md hover:bg-gray-300 focus:outline-none focus:border-gray-700 focus:shadow-outline-royal-blue active:bg-royal-blue-700 md:mt-0">
    //           Login
    //         </button>
    //       </Link>
    //       <Link href="/signup">
    //         <button className="inline-flex justify-center px-4 py-2 mt-4 text-sm font-medium text-white transition duration-150 ease-in-out border border-transparent rounded-md bg-royal-blue-600 hover:bg-royal-blue-500 focus:outline-none focus:border-royal-blue-700 focus:shadow-outline-royal-blue active:bg-royal-blue-700 md:mt-0">
    //           Sign Up
    //         </button>
    //       </Link>
    //     </div>
    //   </div>
    // </header>
    <nav className="m-auto  max-w-7xl container p-6 mx-auto lg:flex lg:justify-between lg:items-center">
      <div className="flex items-center justify-between">
        <div>
          <a
            className="text-2xl font-bold text-gray-800 dark:text-white lg:text-3xl hover:text-gray-700 dark:hover:text-gray-300"
            href="#"
          >
            <img
              className="w-auto h-14 sm:h-16"
              src="/img/buzzdoclogofinal.png"
              alt="Buzzdoc Logo"
            />
          </a>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="text-gray-500 hover:text-gray-600 focus:outline-none focus:text-gray-600"
            aria-label="toggle menu"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
              <path
                fill-rule="evenodd"
                d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-col mt-4 space-y-2 lg:mt-0 lg:flex-row lg:space-x-16 lg:space-y-0">
        <Link href="/">
          <a
            className="text-gray-700 dark:text-gray-200 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
            href="#"
          >
            Home
          </a>
        </Link>
        <a
          className="text-gray-700 dark:text-gray-200 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
          href="#features"
        >
          Features
        </a>
        <a
          className="text-gray-700 dark:text-gray-200 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
          href="#pricing"
        >
          Pricing
        </a>
      </div>

      <div>
        <Link href="/login">
          <button className="inline-flex justify-center px-4 py-2 mt-4 mr-4 text-sm font-medium transition duration-150 ease-in-out bg-gray-200 border border-transparent rounded-md hover:bg-gray-300 focus:outline-none focus:border-gray-700 focus:shadow-outline-royal-blue active:bg-royal-blue-700 md:mt-0">
            Login
          </button>
        </Link>
        <Link href="/signup">
          <button className="inline-flex justify-center px-4 py-2 mt-4 text-sm font-medium text-white transition duration-150 ease-in-out border border-transparent rounded-md bg-royal-blue-600 hover:bg-royal-blue-500 focus:outline-none focus:border-royal-blue-700 focus:shadow-outline-royal-blue active:bg-royal-blue-700 md:mt-0">
            Sign Up
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Header;
