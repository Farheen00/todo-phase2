// Higher-order component for route protection

import { useEffect } from 'react';
import { useRouter } from 'next/router';
import authService from '../services/auth';

const withAuth = (WrappedComponent) => {
  const AuthenticatedComponent = (props) => {
    const router = useRouter();

    useEffect(() => {
      // Check if user is authenticated on mount
      if (!authService.isAuthenticated()) {
        // Redirect to sign in page if not authenticated
        router.push('/signin');
      }
    }, []);

    // Show nothing until authentication is checked
    if (!authService.isAuthenticated()) {
      return <div>Loading...</div>;
    }

    // Render the wrapped component if authenticated
    return <WrappedComponent {...props} />;
  };

  return AuthenticatedComponent;
};

export default withAuth;