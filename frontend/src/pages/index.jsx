// Index page - redirects to appropriate route based on authentication status

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import authService from '../services/auth';

const IndexPage = () => {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Check if user is authenticated
    if (authService.isAuthenticated()) {
      // If authenticated, redirect to dashboard
      router.replace('/dashboard');
    } else {
      // If not authenticated, redirect to signup
      router.replace('/signup');
    }
    setIsCheckingAuth(false);
  }, [router]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-700 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return null; // This won't be reached due to redirect, but included for safety
};

export default IndexPage;