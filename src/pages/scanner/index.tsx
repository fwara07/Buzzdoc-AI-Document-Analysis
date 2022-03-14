import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import Layout from 'components/dashboard/Layout';
import { useRequireAuth } from 'hooks/useRequireAuth';
import Tesseract from 'tesseract.js';
import ReactSplit, { SplitDirection } from '@devbookhq/splitter';
import React, { useState, useEffect } from 'react';

const breadCrumbs = {
  back: {
    path: '/dashboard',
    text: 'Back',
  },
  first: {
    path: '/scanner',
    text: 'Scanner',
  },
};

const Scanner = () => {
  const { user } = useRequireAuth();

  const [selectedFile, setSelectedFile] = useState();
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');

  // create a preview as a side effect, whenever selected file is changed
  useEffect(() => {
    if (!selectedFile) {
      setPreview(undefined);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

    // free memory when ever this component is unmounted
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const onSelectFile = (e) => {
    if (!e.target.files || e.target.files.length === 0) {
      setSelectedFile(undefined);
      return;
    }

    // I've kept this example simple by using the first image instead of multiple
    setSelectedFile(e.target.files[0]);
  };

  const handleClick = () => {
    setLoading(true);
    Tesseract.recognize(preview, 'eng', {
      logger: (m) => console.log(m),
    })
      .catch((err) => {
        console.error(err);
      })
      .then((result) => {
        console.log(result);
        // Get Confidence score
        let confidence = result['data']['confidence'];

        let text = result['data']['text'];
        setLoading(false);
        setText(text);
        alert(text);
      });
  };

  if (!user) return null;
  return (
    <Layout>
      <div className=" py-10 pb-12 mx-auto max-w-screen-2xl ">
        <header className="pb-4 pl-3 mb-6 border-b-2 border-gray-300 sm:py-6">
          {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
          <div className="mt-2 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-gray-800 sm:text-3xl sm:leading-9 sm:truncate">
                Document Scanner
              </h2>
            </div>
          </div>
        </header>

        <div className="w-full p-0 h-screen overflowx-hidden bg-white rounded-lg shadow-md">
          <ReactSplit
            direction={SplitDirection.Horizontal}
            minWidths={[400, 400]}
            gutterClassName="bg-gray-400 h-7/8"
          >
            <div className="overflow-y-auto w-7/8 h-full">
              <div className="flex w-full h-1/4 items-center justify-center bg-grey-lighter">
                <label className="w-1/2 h-3/4 flex flex-col items-center px-4 py-10 bg-gray-100 text-blue rounded-lg shadow-lg tracking-wide uppercase border-4 border-blue border-dashed cursor-pointer hover:bg-blue hover:text-blue-200">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4-4-4 4h3v3h2v-3z" />
                  </svg>
                  <span className="mt-2 text-base leading-normal">
                    Select a file
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => onSelectFile(e)}
                  />
                </label>
              </div>
              {selectedFile && <img src={preview} className="p-8" />}
            </div>
            <div className="overflow-y-auto w-7/8 h-full px-16 py-12">
              <div>
                <button
                  onClick={() => handleClick()}
                  className="w-full h-12 px-6 text-indigo-100 transition-colors duration-150 bg-indigo-700 rounded-lg focus:shadow-outline hover:bg-indigo-800"
                >
                  {loading ? 'Processing...' : 'Extract text from document'}
                </button>
                <div className="border-4 rounded-lg p-8 mt-6">
                  <p>{text}</p>
                </div>
              </div>
            </div>
          </ReactSplit>
        </div>
      </div>
    </Layout>
  );
};

export default Scanner;
