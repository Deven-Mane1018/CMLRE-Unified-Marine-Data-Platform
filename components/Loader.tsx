import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-4 space-x-2">
      <div className="w-3 h-3 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
      <div className="w-3 h-3 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
      <div className="w-3 h-3 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
    </div>
  );
};

export default Loader;