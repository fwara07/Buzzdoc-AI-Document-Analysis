import Link from 'next/link';

const Footer = (): JSX.Element => {
  return (
    <footer className="bg-white">
      <div className="max-w-screen-xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
        <nav className="-mx-5 -my-2 flex flex-wrap justify-center">
          <div className="px-5 py-2">
            <Link href="/">
              <a
                href="#"
                className="text-base leading-6 text-gray-600 hover:text-gray-800"
              >
                Home
              </a>
            </Link>
          </div>
          <div className="px-5 py-2">
            <a
              href="#features"
              className="text-base leading-6 text-gray-600 hover:text-gray-800"
            >
              Features
            </a>
          </div>
          <div className="px-5 py-2">
            <a
              href="#pricing"
              className="text-base leading-6 text-gray-600 hover:text-gray-800"
            >
              Pricing
            </a>
          </div>
          <div className="px-5 py-2">
            <a
              href="mailto:info@buzzdoc.io"
              className="text-base leading-6 text-gray-600 hover:text-gray-800"
            >
              Contact
            </a>
          </div>
          <div className="px-5 py-2">
            <a
              href="https://www.privacypolicygenerator.info/live.php?token=nEW3wZQ2sEIiSUIKaZF2PwSO3gP9hJ5T"
              className="text-base leading-6 text-gray-600 hover:text-gray-800"
            >
              Privacy
            </a>
          </div>
          <div className="px-5 py-2">
            <a
              href="https://www.termsandconditionsgenerator.com/live.php?token=ICCUemDLblmKolIB6LtyHiAcRiO5TIGm"
              className="text-base leading-6 text-gray-600 hover:text-gray-800"
            >
              Terms
            </a>
          </div>
        </nav>
        <div className="mt-8 text-gray-800 text-sm flex justify-center">
          © 2021 Buzzdoc. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
