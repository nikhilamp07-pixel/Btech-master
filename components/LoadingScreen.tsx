import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-200 rounded-full animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Generating Quiz...</h2>
      <p className="text-slate-500 max-w-md">
        Our AI is crafting custom questions based on your selection. This might take a few seconds.
      </p>
    </div>
  );
};