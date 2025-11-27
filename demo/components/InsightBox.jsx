import React from 'react';
import { Lightbulb, AlertTriangle, Search, AlertCircle } from 'lucide-react';

const STYLES = {
  insight: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  discovery: 'bg-blue-50 border-blue-200 text-blue-800',
  critical: 'bg-red-50 border-red-200 text-red-800',
};

const ICONS = {
  insight: Lightbulb,
  warning: AlertTriangle,
  discovery: Search,
  critical: AlertCircle,
};

const ICON_COLORS = {
  insight: 'text-emerald-600',
  warning: 'text-amber-600',
  discovery: 'text-blue-600',
  critical: 'text-red-600',
};

const InsightBox = ({ type = 'insight', children }) => {
  const IconComponent = ICONS[type];
  return (
    <div className={`p-4 rounded-lg border-l-4 ${STYLES[type]} my-4 flex items-start gap-3`}>
      <IconComponent className={`w-5 h-5 flex-shrink-0 mt-0.5 ${ICON_COLORS[type]}`} />
      <span className="font-medium">{children}</span>
    </div>
  );
};

export default InsightBox;
