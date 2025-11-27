import React from 'react';
import { COLAB_URL } from '../utils/constants';

const CoverSection = ({ onStart }) => (
  <div
    className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
    style={{ background: 'linear-gradient(180deg, #f0fdf4 0%, #dcfce7 50%, #f5f5f4 100%)' }}
  >
    {/* Paper texture overlay */}
    <div
      className="absolute inset-0 opacity-30"
      style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
      }}
    />

    <div className="relative z-10 text-center px-6 max-w-4xl">
      {/* Decorative element */}
      <div className="mb-6 flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-600 to-transparent" />
      </div>

      <p className="text-emerald-700 font-medium tracking-widest text-sm mb-4">
        CSE 258 / 158 · ASSIGNMENT 2
      </p>

      <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-800 mb-4 leading-tight">
        Predicting the Stars
      </h1>
      <h2 className="text-2xl md:text-3xl font-serif text-stone-600 mb-6 font-light italic">
        A Hybrid Recommendation System for Amazon Fine Food Reviews
      </h2>

      {/* Task Description */}
      <p className="text-stone-600 font-serif text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
        Can we predict how a customer will rate a product before they write their review?
        We combine <strong className="text-emerald-700">collaborative filtering</strong> with{' '}
        <strong className="text-emerald-700">NLP sentiment analysis</strong> to achieve{' '}
        <strong className="text-emerald-700">50% improvement</strong> over baseline.
      </p>

      {/* Stats preview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-2xl mx-auto">
        {[
          { label: 'Reviews', value: '174K', subtitle: 'after 5-core filter' },
          { label: 'Users', value: '17.6K', subtitle: 'unique reviewers' },
          { label: 'Products', value: '5,000', subtitle: 'food items' },
          { label: 'Best RMSE', value: '0.54', subtitle: '50.2% improvement' },
        ].map((stat, i) => (
          <div key={i} className="text-center p-3 bg-white/50 rounded-xl backdrop-blur">
            <div className="text-2xl md:text-3xl font-serif font-bold text-emerald-700">{stat.value}</div>
            <div className="text-xs text-stone-600 uppercase tracking-wide font-medium">{stat.label}</div>
            <div className="text-xs text-stone-400 mt-1">{stat.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <button
          onClick={onStart}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700
                     rounded-full font-medium text-white shadow-xl hover:shadow-2xl transition-all
                     hover:from-emerald-700 hover:to-emerald-800 hover:scale-105"
        >
          <span className="font-serif text-lg">Explore the Analysis</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>

        <a
          href={COLAB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-stone-300
                     rounded-full font-medium text-stone-700 shadow-md hover:shadow-lg transition-all
                     hover:border-emerald-500 hover:text-emerald-700"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.4c5.302 0 9.6 4.298 9.6 9.6s-4.298 9.6-9.6 9.6S2.4 17.302 2.4 12 6.698 2.4 12 2.4zm-1.2 4.8v4.8H6l6 7.2 6-7.2h-4.8V7.2h-2.4z"/>
          </svg>
          <span className="font-serif">View Notebook in Colab</span>
        </a>
      </div>

      {/* Model Highlights */}
      <div className="bg-white/70 backdrop-blur rounded-2xl p-6 max-w-3xl mx-auto border border-stone-200 shadow-sm">
        <h3 className="font-serif font-bold text-stone-700 mb-4 text-sm uppercase tracking-wide">Models Implemented</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { name: 'Neural SVD', color: 'bg-purple-100 text-purple-700' },
            { name: 'XGBoost Hybrid', color: 'bg-green-100 text-green-700' },
            { name: 'End-to-End DNN', color: 'bg-cyan-100 text-cyan-700' },
            { name: 'Neural FM', color: 'bg-pink-100 text-pink-700' },
            { name: 'Ensemble', color: 'bg-emerald-100 text-emerald-700 font-bold' },
          ].map((model, i) => (
            <span key={i} className={`px-3 py-1 rounded-full text-sm ${model.color}`}>
              {model.name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-600 to-transparent" />
      </div>
    </div>
  </div>
);

export default CoverSection;
