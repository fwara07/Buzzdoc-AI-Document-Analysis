import { Step } from 'interfaces/home';
import Steps1 from './Steps1';
import Steps2 from './Steps2';
import Steps3 from './Steps3';

interface Props {
  version: number;
  image: string;
  steps: Step[];
}

const StepsSection: React.FC<Props> = ({ version, steps, image }) => {
  // List of different component versions. You can easily switch between versions from the CMS.
  const components = {
    1: Steps1,
    2: Steps2,
    3: Steps3,
  };

  // Use the version prop to determine which component to render. Fallback to 1.
  const StepsComponent = components[version] || components[1];

  // Default return version 1, with hero image on the right
  return (
    <section className="py-20 bg-white">
      <div className="flex flex-col px-8 mx-auto space-y-12 max-w-7xl xl:px-12">
        <div className="flex flex-col justify-between mb-8 animated fadeIn sm:flex-row">
          <div className="flex items-center mb-8 sm:w-1/2 md:w-6/12 sm:order-last">
            <img
              className="shadow-xl rounded-3xl"
              src="img/step1.png"
              alt="Step 1"
            />
          </div>
          <div className="flex flex-col justify-center mt-5 mb-8 md:mt-0 sm:w-1/2 md:w-5/12 sm:pr-16">
            <p className="mb-2 text-sm font-semibold leading-none text-left text-indigo-700 uppercase">
              Step 1
            </p>
            <h3 className="mt-2 text-2xl font-semibold sm:text-left md:text-4xl">
              Create a free Account
            </h3>
            <p className="mt-5 text-lg text-gray-700 text md:text-left">
              Start by creating a free account, with no credit card required.
              All you need is an email and password.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between mb-8 animated fadeIn sm:flex-row">
          <div className="flex items-center mb-8 sm:w-1/2 md:w-6/12">
            <img className="shadow-xl rounded-3xl" src="img/step2.png" alt="" />
          </div>
          <div className="flex flex-col justify-center mt-5 mb-8 md:mt-0 sm:w-1/2 md:w-5/12 sm:pl-16">
            <p className="mb-2 text-sm font-semibold leading-none text-left text-indigo-700 uppercase">
              Step 2
            </p>
            <h3 className="mt-2 font-semibold text-2xl sm:text-left md:text-4xl">
              Create a new analysis
            </h3>
            <p className="mt-5 text-lg text-gray-700 text md:text-left">
              Name your anlaysis, upload your desired to document to analyse
              then your all set for the next step.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between mb-8 animated fadeIn sm:flex-row">
          <div className="flex items-center mb-8 sm:w-1/2 md:w-6/12 sm:order-last">
            <img className="shadow-xl rounded-3xl" src="img/step3.png" alt="" />
          </div>
          <div className="flex flex-col justify-center mt-5 mb-8 md:mt-0 sm:w-1/2 md:w-5/12 sm:pr-16">
            <p className="mb-2 text-sm font-semibold leading-none text-left text-indigo-700 uppercase">
              Step 3
            </p>
            <h3 className="mt-2 font-semibold text-2xl sm:text-left md:text-4xl">
              Start Analyzing
            </h3>
            <p className="mt-5 text-lg text-gray-700 text md:text-left">
              Once the document is uploaded, use our advance document viewer
              tool and a set of AI tools to make an in-depth analysis{' '}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
