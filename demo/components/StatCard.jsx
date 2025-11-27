import React from 'react';
import AnimatedCounter from './AnimatedCounter';

const StatCard = ({ label, value, suffix = '', decimals = 0, icon }) => (
  <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
    {icon && <div className="text-2xl mb-2">{icon}</div>}
    <div className="text-stone-500 text-sm font-medium mb-1">{label}</div>
    <div className="text-2xl font-serif font-bold text-stone-800">
      <AnimatedCounter
        value={value}
        suffix={suffix}
        decimals={suffix === '%' ? 1 : decimals}
      />
    </div>
  </div>
);

export default StatCard;
