import React from 'react';
import { COLAB_URL } from '../utils/constants';

const CodeSnippet = ({ code, title, cellRef }) => (
  <div className="my-4 rounded-lg overflow-hidden shadow-lg border border-stone-300"
       style={{background: 'linear-gradient(135deg, #fafaf9 0%, #f5f5f4 100%)'}}>
    <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-stone-200 to-stone-100 border-b border-stone-300">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="ml-2 text-stone-600 font-mono text-xs">{title}</span>
      </div>
      {cellRef && (
        <a href={`${COLAB_URL}#scrollTo=${cellRef}`}
           target="_blank"
           rel="noopener noreferrer"
           className="text-xs text-emerald-700 hover:text-emerald-800 hover:underline font-medium">
          View in Colab →
        </a>
      )}
    </div>
    <pre className="p-4 overflow-x-auto text-xs leading-relaxed">
      <code className="text-stone-700 font-mono">{code}</code>
    </pre>
  </div>
);

export default CodeSnippet;
