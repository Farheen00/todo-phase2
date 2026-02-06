// Responsive layout component

import React from 'react';

const ResponsiveLayout = ({ children, className = '' }) => {
  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6 sm:py-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ResponsiveLayout;