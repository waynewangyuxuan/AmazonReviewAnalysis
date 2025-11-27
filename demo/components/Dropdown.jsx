import React, { useState } from 'react';

const Dropdown = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-stone-200 rounded-lg overflow-hidden my-4 bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between bg-stone-50 hover:bg-stone-100 transition-colors text-left"
      >
        <span className="font-semibold text-stone-800">{title}</span>
        <svg
          className={`w-5 h-5 text-stone-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}
      >
        <div className="px-5 py-4 border-t border-stone-200">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Dropdown;
