import React from 'react';

const NAV_ITEMS = ['Cover', 'Task', 'Data', 'EDA', 'Models', 'Results', 'Conclusion'];

const Navigation = ({ currentSection, onNavigate, totalSections }) => {
  if (currentSection === 0) return null;

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white text-sm font-bold">
              ★
            </div>
            <span className="font-serif font-semibold text-stone-800 hidden md:block">
              Predicting the Stars
            </span>
          </div>
          <div className="flex gap-1">
            {NAV_ITEMS.slice(1).map((item, i) => (
              <button
                key={i}
                onClick={() => onNavigate(i + 1)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all
                  ${currentSection === i + 1
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-stone-500 hover:text-stone-700'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Bottom Navigation Controls */}
      <div className="fixed bottom-6 right-6 flex gap-2 z-50">
        <button
          onClick={() => onNavigate(Math.max(0, currentSection - 1))}
          className="w-10 h-10 rounded-full bg-white border border-stone-300 shadow-lg flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-all"
        >
          ←
        </button>
        <button
          onClick={() => onNavigate(Math.min(totalSections - 1, currentSection + 1))}
          disabled={currentSection === totalSections - 1}
          className="w-10 h-10 rounded-full bg-emerald-600 shadow-lg flex items-center justify-center text-white hover:bg-emerald-700 transition-all disabled:opacity-50"
        >
          →
        </button>
      </div>

      {/* Progress Dots */}
      <div className="fixed bottom-6 left-6 flex gap-1.5 z-50">
        {Array.from({ length: totalSections }).map((_, i) => (
          <button
            key={i}
            onClick={() => onNavigate(i)}
            className={`h-2 rounded-full transition-all ${
              i === currentSection
                ? 'w-6 bg-emerald-600'
                : 'w-2 bg-stone-300 hover:bg-stone-400'
            }`}
          />
        ))}
      </div>
    </>
  );
};

export default Navigation;
