import React from 'react';

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-8 text-center">
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-2">
      {children}
    </h2>
    {subtitle && (
      <p className="text-stone-600 font-light text-lg">{subtitle}</p>
    )}
  </div>
);

export default SectionTitle;
