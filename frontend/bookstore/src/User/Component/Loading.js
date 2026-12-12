import React from 'react';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center p-12 min-h-[250px]">
      <div className="relative w-12 h-12">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
      </div>
      <p className="text-xs font-semibold text-slate-400 mt-3 tracking-wide">Loading BookNest...</p>
    </div>
  );
}
