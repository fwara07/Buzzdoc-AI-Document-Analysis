interface Props {
  title: string;
  description: string;
  image: string;
}

const Hero1: React.FC<Props> = ({ title, description, image }): JSX.Element => {
  return (
    <section className="pl-2 pt-2 text-gray-700 body-font">
      <div className="container flex flex-col items-center px-5 py-24 mx-auto md:flex-row">
        <div className="flex flex-col items-center mb-16 text-center lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 md:items-start md:text-left md:mb-0">
          <h1 className="mb-4 mb-8 text-3xl font-bold text-gray-800 title-font sm:text-6xl">
            {title}
          </h1>
          <p className="mb-8 leading-relaxed pr-4 text-xl text-gray-500">
            {description}
          </p>
          <div className="flex justify-center">
            <button className="inline-flex px-5 py-3 text-lg text-white bg-indigo-500 border-0 rounded-lg focus:outline-none hover:bg-indigo-600">
              Try it for free
            </button>
          </div>
        </div>
        <div className="w-11/12 lg:max-w-lg lg:w-full md:w-1/2">
          <img
            className="object-cover transform skew-y-12 object-center rounded-lg"
            alt="hero"
            src={image}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero1;
