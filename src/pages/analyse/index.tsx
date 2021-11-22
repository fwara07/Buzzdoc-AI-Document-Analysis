import { useRequireAuth } from 'hooks/useRequireAuth';
import Layout from 'components/dashboard/Layout';
import Button from 'components/elements/Button';
import { useForm } from 'react-hook-form';
import BreadCrumbs from 'components/dashboard/BreadCrumbs';
import { storage } from 'config/firebase';
import { useToast } from 'hooks/useToast';
import { useState, useEffect } from 'react';
import { createAnalysis, getAllUserAnalysis } from 'services/analysis';
import { useRouter } from 'next/router';

const AnalysePage: React.FC = () => {
  const [name, setName] = useState('');
  const [pdfName, setPdfName] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(null);
  const { user } = useRequireAuth();
  const { addToast } = useToast();
  const { push } = useRouter();

  if (!user) return null;

  const breadCrumbs = {
    back: {
      path: '/analyse',
      text: 'Back',
    },
    first: {
      path: '/analyse',
      text: 'Analyse',
    },
  };

  const handleUpload = (event) => {
    const pdf = event.target.files[0];
    console.log(pdf);
    const uploadTask = storage.ref(`docs/${pdf.name}`).put(pdf);
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        // Progress
        const progress = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        setProgress(progress);
      },
      (error) => {
        // Error
        console.log(error);
      },
      () => {
        // Complete
        storage
          .ref(`docs`)
          .child(pdf.name)
          .getDownloadURL()
          .then((url) => {
            setPdfName(pdf.name);
            setPdfUrl(url);
            console.log(url);
          });
      }
    );
  };

  const handleName = (e) => {
    setName(e.target.value);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const data = { name: '', pdfUrl: '' };
    if (name != '') {
      data['name'] = name;
      if (pdfUrl) {
        data['pdfUrl'] = pdfUrl;
        const res = await createAnalysis({ name, pdfUrl });
        console.log(res);
        console.log(res);
        setIsLoading(false);
        if (res?.error) {
          console.error(res.error);
          addToast({
            title: 'Error',
            description: res.error.message,
            type: 'error',
          });
        } else {
          setName('');
          setPdfUrl('');
          setPdfName('');
          push(`analyse/${localStorage.getItem('analysisID')}`);
          localStorage.removeItem('analysisID');
          addToast({
            title: 'Analysis Started',
            description: 'You have successfully started a document analysis.',
            type: 'success',
          });
        }
      } else {
        addToast({
          title: 'No Title created',
          description: 'You must create a title to proceed.',
          type: 'error',
        });
      }
    } else {
      addToast({
        title: 'No pdf selected',
        description: 'You must selected a pdf to proceed.',
        type: 'error',
      });
    }
    if (
      localStorage.getItem('analysisID') !== null ||
      localStorage.getItem('analysisID') !== undefined
    ) {
      localStorage.removeItem('analysisID');
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl px-4 py-10 pb-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <header className="pb-4 pl-3 mb-6 border-b-2 border-gray-300 sm:py-6">
          {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
          <div className="mt-2 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-gray-800 sm:text-3xl sm:leading-9 sm:truncate">
                Legal Document Analysis
              </h2>
            </div>
          </div>
        </header>

        <div className="grid justify-items-center h-496 mt-8 overflow-hidden bg-white rounded-lg shadow-md">
          <div>
            <div className="pt-10 h-screen px-2">
              <div className="max-w-md mx-auto bg-white rounded-lg overflow-hidden md:max-w-lg">
                <div className="md:flex">
                  <div className="w-full">
                    <div className="p-6 border-b-2">
                      {' '}
                      <span className="text-2xl font-bold text-gray-600">
                        Add documents for analysis
                      </span>{' '}
                    </div>
                    <form onSubmit={onSubmit}>
                      <div className="p-3">
                        <div className="mb-2">
                          {' '}
                          <span className="text-sm">Title</span>{' '}
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={handleName}
                            className="h-12 px-3 w-full border-gray-200 border rounded focus:outline-none focus:border-gray-300"
                          />{' '}
                        </div>
                        <div className="mb-2">
                          {' '}
                          <span>Attachments</span>
                          <div className="relative h-40 rounded-lg border-dashed border-2 border-gray-200 bg-white flex justify-center items-center hover:cursor-pointer">
                            <div className="absolute">
                              <div className="flex flex-col items-center ">
                                {' '}
                                <i className="fa fa-cloud-upload fa-3x text-gray-200"></i>{' '}
                                <span className="block text-gray-400 font-normal">
                                  Drag your file here
                                </span>{' '}
                                <span className="block text-gray-400 font-normal">
                                  or
                                </span>{' '}
                                <span className="block text-blue-400 font-normal">
                                  Browse file
                                </span>{' '}
                              </div>
                            </div>{' '}
                            <input
                              type="file"
                              className="h-full w-full opacity-0"
                              accept=".pdf"
                              name=""
                              onChange={handleUpload}
                              required
                            />
                          </div>
                          <div className="flex justify-between items-center text-gray-400">
                            {' '}
                            <span>Accepted file type: (.pdf) only</span>{' '}
                            <span className="flex items-center ">
                              <i className="fa fa-lock mr-1"></i> secure
                            </span>{' '}
                          </div>
                        </div>
                        {pdfName !== '' && (
                          <div className="my-4 flex justify-center items-center m-1 font-medium py-3 px-2 bg-white rounded-full text-orange-100 bg-white border border-blue-700 ">
                            <div className="text-xs font-medium max-w-full flex-initial">
                              {pdfName}
                            </div>
                          </div>
                        )}
                        <div className="mt-3 text-center pb-3">
                          {' '}
                          <button
                            type="submit"
                            disabled={pdfUrl === '' || isLoading ? true : false}
                            className="w-full h-12 text-lg w-32 bg-blue-600 rounded text-white hover:bg-blue-700"
                          >
                            {isLoading ? 'Loading...' : 'Start'}
                          </button>{' '}
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AnalysePage;
