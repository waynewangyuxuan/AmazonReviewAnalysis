import React from 'react';

const STYLES = {
  insight: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  discovery: 'bg-blue-50 border-blue-200 text-blue-800',
  critical: 'bg-red-50 border-red-200 text-red-800',
};

const ICONS = {
  insight: '💡',
  warning: '⚠️',
  discovery: '🔍',
  critical: '🚨',
};

const InsightBox = ({ type = 'insight', children }) => (
  <div className={`p-4 rounded-lg border-l-4 ${STYLES[type]} my-4`}>
    <span className="mr-2">{ICONS[type]}</span>
    <span className="font-medium">{children}</span>
  </div>
);

export default InsightBox;
