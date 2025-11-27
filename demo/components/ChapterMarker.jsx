import React from 'react';

const ChapterMarker = ({ number, title }) => (
  <div className="flex items-center gap-4 mb-6">
    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center text-white font-serif text-xl font-bold shadow-lg">
      {number}
    </div>
    <div>
      <div className="text-xs uppercase tracking-widest text-emerald-700 font-medium">
        Chapter {number}
      </div>
      <div className="text-xl font-serif font-semibold text-stone-800">
        {title}
      </div>
    </div>
  </div>
);

export default ChapterMarker;
