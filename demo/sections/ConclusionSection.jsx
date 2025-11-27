import React from 'react';
import { ChapterMarker } from '../components';
import { COLAB_URL } from '../utils/constants';

const conclusions = [
  {
    icon: '🎯',
    title: 'Two-Stage Wins',
    desc: 'XGBoost hybrid outperforms end-to-end neural networks with simpler architecture.',
  },
  {
    icon: '⚠️',
    title: 'Alignment Matters',
    desc: 'The data alignment bug was silent but catastrophic — always verify your pipeline.',
  },
  {
    icon: '💬',
    title: 'NLP Adds Value',
    desc: 'Sentiment (r=0.45) is the strongest content feature, proving text analysis worthwhile.',
  },
  {
    icon: '📊',
    title: '50% Improvement',
    desc: 'From 1.09 to 0.54 RMSE — collaborative filtering + content is powerful.',
  },
];

const ConclusionSection = () => (
  <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #ecfdf5 0%, #f0fdf4 100%)' }}>
    <div className="max-w-4xl mx-auto">
      <ChapterMarker number="6" title="Conclusions" />

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {conclusions.map((item, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <div className="text-3xl mb-3">{item.icon}</div>
            <h4 className="font-serif font-bold text-stone-800 mb-2">{item.title}</h4>
            <p className="text-stone-600 font-serif text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-8 border border-stone-200 shadow-sm text-center">
        <h3 className="text-2xl font-serif font-bold text-stone-800 mb-4">Thank You</h3>
        <p className="text-stone-600 font-serif mb-6">
          Full code available in the Jupyter notebook
        </p>
        <a
          href={COLAB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700
                     rounded-full font-medium text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <span className="font-serif">Open in Google Colab</span>
          <span>→</span>
        </a>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-600 to-transparent" />
      </div>
    </div>
  </div>
);

export default ConclusionSection;
