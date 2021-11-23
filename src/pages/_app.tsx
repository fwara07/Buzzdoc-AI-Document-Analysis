import { AppProps } from 'next/app';

import { AuthProvider } from 'hooks/useAuth';
import { TeamProvider } from 'hooks/useTeam';
import { ToastProvider } from 'hooks/useToast';
import 'css/tailwind.css';
import '@react-pdf-viewer/open/lib/styles/index.css';
import '@react-pdf-viewer/highlight/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import '@react-pdf-viewer/core/lib/styles/index.css';

export default function App({ Component, pageProps }: AppProps): JSX.Element {
  return (
    <AuthProvider>
      <TeamProvider>
        <ToastProvider>
          <Component {...pageProps} />
        </ToastProvider>
      </TeamProvider>
    </AuthProvider>
  );
}
