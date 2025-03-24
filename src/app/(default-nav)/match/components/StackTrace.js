import React from 'react';

export default function StackTrace({ errLogA, errLogB }) {  
  const errorContent = () => {
    if (errLogA) {
      return (
        <div className="font-mono text-sm">
          <pre>{errLogA}</pre>
        </div>
      );
    } else if (errLogB) {
      return (
        <div className="font-mono text-sm">
          <pre>{errLogB}</pre>
        </div>
      );
    } else {
      return <div className="text-gray-500">No stack trace available</div>;
    }
  };

  return (
    <div className="border border-gray-300 rounded-md bg-black p-4 mb-4">
      <div className="overflow-x-auto whitespace-nowrap pb-2 max-w-full text-green-500">
        {errorContent()}
      </div>
    </div>
  );
}