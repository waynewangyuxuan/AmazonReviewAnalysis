import React from 'react';

const WordCloud = ({ words, colorClass }) => (
  <div className="flex flex-wrap gap-2 justify-center p-4">
    {words.map((word, i) => (
      <span
        key={i}
        className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}
        style={{
          fontSize: `${1 + (words.length - i) * 0.08}rem`,
          opacity: 0.7 + (words.length - i) * 0.03
        }}
      >
        {word}
      </span>
    ))}
  </div>
);

export default WordCloud;
