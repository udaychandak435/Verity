import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import '../styles/globals.css';
import { UserProvider, useUser } from '../context/UserContext';

const PUBLIC_PATHS = ['/', '/pages/signup'];

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    const isPublic = PUBLIC_PATHS.includes(router.pathname);
    if (!user.signedUp && !isPublic) {
      router.replace('/pages/signup');
    }
  }, [user.signedUp, router.pathname]);

  return <>{children}</>;
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <UserProvider>
      <AuthGate>
        <Component {...pageProps} />
      </AuthGate>
    </UserProvider>
  );
}
