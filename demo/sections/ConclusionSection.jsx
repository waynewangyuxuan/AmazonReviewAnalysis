import React from 'react';
import { ChapterMarker, InsightBox } from '../components';
import { COLAB_URL } from '../utils/constants';

const keyFindings = [
  {
    icon: '🏆',
    title: 'Best Model: Ensemble (XGBoost + DNN)',
    desc: 'Simple averaging of two diverse models achieves 0.5356 RMSE, a 50.7% improvement over the content-only baseline.',
    highlight: true,
  },
  {
    icon: '🎯',
    title: 'Two-Stage Hybrids Outperform End-to-End',
    desc: 'XGBoost Hybrid (0.5605) beats the end-to-end DNN (0.5994), suggesting careful feature engineering with tree-based meta-learners is more effective than pure neural approaches for this task.',
  },
  {
    icon: '🧮',
    title: 'Collaborative Filtering Dominates',
    desc: 'Neural SVD predictions account for 84% of XGBoost feature importance, confirming that user-item interaction patterns are far more predictive than content features alone.',
  },
  {
    icon: '💬',
    title: 'Content Features Add Modest Value',
    desc: 'Sentiment (r=0.45) is the strongest content feature, but content-only achieves just 1.09 RMSE. The combination with collaborative filtering is key.',
  },
];

const limitations = [
  {
    title: 'Class Imbalance',
    desc: '1★ and 2★ reviews comprise only 12.7% of data, leading to higher prediction errors for negative ratings (MAE ~1.5 vs ~0.4 for 5★).',
  },
  {
    title: 'Cold Start Problem',
    desc: 'New users/items without interaction history cannot benefit from collaborative filtering. Our 5-core filtering excludes these cases.',
  },
  {
    title: 'Temporal Dynamics',
    desc: 'User preferences and item popularity change over time. Our model treats all interactions equally without temporal weighting.',
  },
  {
    title: 'Single Dataset',
    desc: 'Results are specific to Amazon Fine Foods. Generalization to other domains (movies, electronics) requires further validation.',
  },
];

const futureWork = [
  {
    title: 'Class-Weighted Loss',
    desc: 'Apply inverse frequency weighting or focal loss to better handle minority classes (1★, 2★ reviews).',
  },
  {
    title: 'Attention Mechanisms',
    desc: 'Use transformer-based text encoders (BERT, RoBERTa) for richer semantic features beyond VADER sentiment.',
  },
  {
    title: 'Temporal Modeling',
    desc: 'Incorporate recurrent components or time-decay weighting to capture evolving preferences.',
  },
  {
    title: 'Learned Ensembling',
    desc: 'Replace simple averaging with a learned meta-model (stacking) for optimal prediction combination.',
  },
];

const ConclusionSection = () => (
  <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #ecfdf5 0%, #f0fdf4 100%)' }}>
    <div className="max-w-5xl mx-auto">
      <ChapterMarker number="5" title="Conclusions & Future Work" />

      {/* Summary Statement */}
      <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
        <p className="text-stone-700">
          We developed a hybrid recommendation system for rating prediction on the Amazon Fine Foods dataset,
          combining <strong>collaborative filtering</strong> (Neural SVD) with <strong>content-based features</strong> (sentiment, review length)
          using both two-stage (XGBoost) and end-to-end (DNN) approaches.
        </p>
      </div>

      {/* ===== 5.1: Key Findings ===== */}
      <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
        <span className="text-emerald-600">5.1</span> Key Findings
      </h3>

      <div className="grid md:grid-cols-2 gap-4 mb-10">
        {keyFindings.map((item, i) => (
          <div
            key={i}
            className={`rounded-xl p-5 border shadow-sm ${
              item.highlight
                ? 'bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-300'
                : 'bg-white border-stone-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl">{item.icon}</div>
              <div>
                <h4 className="font-serif font-bold text-stone-800 mb-1">{item.title}</h4>
                <p className="text-stone-600 font-serif text-sm">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== 5.2: Limitations ===== */}
      <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
        <span className="text-emerald-600">5.2</span> Limitations
      </h3>

      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-10">
        <div className="grid md:grid-cols-2 gap-4">
          {limitations.map((item, i) => (
            <div key={i} className="flex gap-3">
              <div className="text-amber-500 text-lg">⚠️</div>
              <div>
                <h4 className="font-serif font-semibold text-stone-700 text-sm">{item.title}</h4>
                <p className="text-stone-500 font-serif text-xs mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== 5.3: Future Work ===== */}
      <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
        <span className="text-emerald-600">5.3</span> Future Work
      </h3>

      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-10">
        <div className="grid md:grid-cols-2 gap-4">
          {futureWork.map((item, i) => (
            <div key={i} className="flex gap-3">
              <div className="text-blue-500 text-lg">💡</div>
              <div>
                <h4 className="font-serif font-semibold text-stone-700 text-sm">{item.title}</h4>
                <p className="text-stone-500 font-serif text-xs mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Final Summary Box ===== */}
      <InsightBox type="discovery">
        <strong>Bottom Line:</strong> For rating prediction tasks, a two-stage hybrid approach combining
        neural collaborative filtering with gradient boosting provides the best balance of accuracy,
        interpretability, and computational efficiency. The key insight is that collaborative signals
        (who rated what) are far more predictive than content signals (what they wrote), but combining
        both yields the best results.
      </InsightBox>

      {/* ===== Thank You & Links ===== */}
      <div className="bg-white rounded-xl p-8 border border-stone-200 shadow-sm text-center mt-10">
        <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2">Thank You!</h3>
        <p className="text-stone-500 font-serif text-sm mb-6">
          CSE 258/158 Assignment 2 — Rating Prediction on Amazon Fine Foods
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-6">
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

        <div className="text-xs text-stone-400 font-serif">
          Built with PyTorch, XGBoost, and React
        </div>
      </div>

      {/* Decorative divider */}
      <div className="mt-8 flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-600 to-transparent" />
      </div>
    </div>
  </div>
);

export default ConclusionSection;
