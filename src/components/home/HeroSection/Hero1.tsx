import Link from 'next/link';

interface Props {
  title: string;
  description: string;
  image: string;
}

const Hero1: React.FC<Props> = ({ title, description, image }): JSX.Element => {
  return (
    // <section className="pl-2 pt-2 text-gray-700 body-font">
    //   <div className="container flex flex-col items-center px-5 py-24 mx-auto md:flex-row">
    //     <div className="flex flex-col items-center mb-16 text-center lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 md:items-start md:text-left md:mb-0">
    //       <h1 className="mb-4 mb-8 text-3xl font-bold text-gray-800 title-font sm:text-6xl">
    //         {title}
    //       </h1>
    //       <p className="mb-8 leading-relaxed pr-4 text-xl text-gray-500">
    //         {description}
    //       </p>
    //       <div className="flex justify-center">
    //         <button className="inline-flex px-5 py-3 text-lg text-white bg-indigo-500 border-0 rounded-lg focus:outline-none hover:bg-indigo-600">
    //           Try it for free
    //         </button>
    //       </div>
    //     </div>
    //     <div className="w-11/12 lg:max-w-lg lg:w-full md:w-1/2">
    //       <img
    //         className="object-cover transform skew-y-12 object-center rounded-lg"
    //         alt="hero"
    //         src={image}
    //         loading="lazy"
    //       />
    //     </div>
    //   </div>
    // </section>

    <section className="bg-white dark:bg-gray-800">
      <div className="container px-6 py-16 mx-auto text-center">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white md:text-4xl">
            {title}
          </h1>
          <p className="mt-6 text-gray-500 dark:text-gray-300">{description}</p>
          <Link href="/signup">
            <button className="px-6 py-2 mt-6 text-sm font-medium leading-5 text-center text-white capitalize bg-blue-600 rounded-lg hover:bg-blue-500 md:mx-0 md:w-auto focus:outline-none">
              Get Started
            </button>
          </Link>
          <p className="mt-3 text-sm text-gray-400 ">No credit card required</p>
        </div>

        <div className="flex justify-center mt-14">
          <div className="relative w-full md:w-4/5">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
            <div className="rounded-xl">
              <img
                className="relative object-cover object-center rounded-3xl shadow-lg"
                alt="hero"
                src={image}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero1;
