import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, ReferenceLine
} from 'recharts';
import {
  Database, Grid3X3, Brain, Shuffle, MessageSquare, TreePine,
  BookOpen
} from 'lucide-react';
import { ChapterMarker, InsightBox } from '../components';

// Dataset usage in prior work
const datasetPapers = [
  {
    authors: 'McAuley & Leskovec',
    year: 2013,
    title: 'From Amateurs to Connoisseurs: Modeling the Evolution of User Expertise',
    venue: 'WWW',
    contribution: 'Primary dataset citation. Introduced latent factor models accounting for user experience evolution.',
    relevance: 'Foundational work establishing that user expertise affects ratings.',
  },
  {
    authors: 'McAuley & Leskovec',
    year: 2013,
    title: 'Hidden Factors and Hidden Topics (HFT)',
    venue: 'RecSys',
    contribution: 'Combined latent rating dimensions with LDA topic models.',
    metrics: 'MSE: 1.515 (MF alone) vs 1.431 (HFT) on Amazon Gourmet Foods',
    relevance: 'Showed text features improve prediction by 5-10%.',
  },
];

// Prior approaches organized by method
const priorApproaches = [
  {
    category: 'Matrix Factorization',
    icon: Grid3X3,
    color: 'emerald',
    papers: [
      {
        authors: 'Koren, Bell & Volinsky',
        year: 2009,
        title: 'Matrix Factorization Techniques for Recommender Systems',
        venue: 'IEEE Computer',
        citations: '10,000+',
        key: 'BiasSVD formulation: r = u + bu + bi + qi·pu',
      },
      {
        authors: 'Funk',
        year: 2006,
        title: 'Netflix Update: Try This at Home',
        venue: 'Blog',
        key: 'Incremental SVD via SGD on sparse matrices',
      },
      {
        authors: 'Koren',
        year: 2008,
        title: 'Factorization Meets the Neighborhood (SVD++)',
        venue: 'KDD',
        key: 'Implicit feedback signals improve predictions',
      },
    ],
  },
  {
    category: 'Neural Collaborative Filtering',
    icon: Brain,
    color: 'teal',
    papers: [
      {
        authors: 'He et al.',
        year: 2017,
        title: 'Neural Collaborative Filtering (NCF)',
        venue: 'WWW',
        key: 'Replace inner product with learned neural architecture',
      },
      {
        authors: 'He & Chua',
        year: 2017,
        title: 'Neural Factorization Machines',
        venue: 'SIGIR',
        key: 'Bi-interaction layer for feature interactions + MLP',
      },
      {
        authors: 'Cheng et al.',
        year: 2016,
        title: 'Wide & Deep Learning',
        venue: 'DLRS (Google)',
        key: 'Memorization (wide) + generalization (deep)',
      },
    ],
  },
  {
    category: 'Hybrid Systems',
    icon: Shuffle,
    color: 'blue',
    papers: [
      {
        authors: 'Burke',
        year: 2002,
        title: 'Hybrid Recommender Systems: Survey and Experiments',
        venue: 'UMUAI',
        citations: '4,298+',
        key: 'Taxonomy: weighted, switching, cascade, meta-level',
      },
      {
        authors: 'Behera et al.',
        year: 2024,
        title: 'Hybrid CF Using MF and XGBoost',
        venue: 'Comp. & Elec. Eng.',
        key: 'MF predictions as features for XGBoost meta-learner',
      },
    ],
  },
  {
    category: 'Sentiment & Text Features',
    icon: MessageSquare,
    color: 'amber',
    papers: [
      {
        authors: 'Hutto & Gilbert',
        year: 2014,
        title: 'VADER Sentiment Analysis',
        venue: 'ICWSM',
        key: 'Rule-based sentiment, F1=0.96 on tweets',
      },
      {
        authors: 'Mudambi & Schuff',
        year: 2010,
        title: 'What Makes a Helpful Online Review?',
        venue: 'MIS Quarterly',
        citations: '2,272+',
        key: 'Review length correlates with helpfulness',
      },
    ],
  },
  {
    category: 'Gradient Boosting',
    icon: TreePine,
    color: 'green',
    papers: [
      {
        authors: 'Chen & Guestrin',
        year: 2016,
        title: 'XGBoost: A Scalable Tree Boosting System',
        venue: 'KDD',
        citations: '45,000+',
        key: 'Regularized boosting, sparsity-aware, cache-efficient',
      },
      {
        authors: 'Shwartz-Ziv & Armon',
        year: 2021,
        title: 'Tabular Data: Deep Learning is Not All You Need',
        venue: 'Information Fusion',
        key: 'XGBoost + Deep ensemble outperforms either alone',
      },
    ],
  },
];

// Benchmark comparison data
const benchmarkData = [
  { name: 'Netflix Baseline', rmse: 1.054, type: 'baseline', domain: 'Netflix' },
  { name: 'Netflix Cinematch', rmse: 0.9525, type: 'prior', domain: 'Netflix' },
  { name: 'Netflix Winner', rmse: 0.8567, type: 'prior', domain: 'Netflix' },
  { name: 'Amazon Published', rmse: 1.10, type: 'baseline', domain: 'Amazon' },
  { name: 'HFT (McAuley)', rmse: 1.197, type: 'prior', domain: 'Amazon' },
  { name: 'Our Baseline', rmse: 1.086, type: 'ours', domain: 'Amazon' },
  { name: 'Our Ensemble', rmse: 0.536, type: 'ours', domain: 'Amazon' },
];

const comparisonTable = [
  {
    aspect: 'Collaborative Filtering',
    priorWork: 'BiasSVD with explicit inner product',
    ourApproach: 'Neural SVD with learned embeddings',
    outcome: 'Similar performance, more flexible',
  },
  {
    aspect: 'Text Features',
    priorWork: 'LDA topics (HFT model)',
    ourApproach: 'VADER sentiment + review length',
    outcome: 'Simpler, comparable improvement',
  },
  {
    aspect: 'Hybrid Architecture',
    priorWork: 'Joint optimization or feature concatenation',
    ourApproach: 'Two-stage: SVD predictions -> XGBoost',
    outcome: '48.4% improvement over baseline',
  },
  {
    aspect: 'Ensemble Method',
    priorWork: 'Netflix: 107+ models, complex blending',
    ourApproach: 'Simple average of XGBoost + DNN',
    outcome: '50.7% improvement, much simpler',
  },
];

const RelatedWorkSection = () => {
  const [activeCategory, setActiveCategory] = useState('Matrix Factorization');

  const activeApproach = priorApproaches.find(a => a.category === activeCategory);

  const colorMap = {
    emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', badge: 'bg-emerald-100' },
    teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', badge: 'bg-teal-100' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-100' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-100' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', badge: 'bg-green-100' },
  };

  return (
    <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #ecfdf5 0%, #f0fdf4 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <ChapterMarker number="2" title="Related Work" />

        <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
          <p className="text-stone-700">
            Our hybrid recommendation system builds on decades of research in collaborative filtering,
            neural networks, and ensemble methods. This section situates our approach within the broader
            research landscape.
          </p>
        </div>

        {/* ===== 2.1: Dataset Origins ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-600">2.1</span> Dataset Origins & Prior Use
        </h3>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
              <Database className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-stone-800">Amazon Fine Food Reviews (SNAP)</h4>
              <p className="text-stone-600 font-serif text-sm mt-1">
                568,454 reviews from 256,059 users across 74,258 products (Oct 1999 - Oct 2012).
                Includes full review text, summary, 1-5 star ratings, and helpfulness votes.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {datasetPapers.map((paper, i) => (
              <div key={i} className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-serif font-semibold text-stone-800 text-sm">
                      {paper.authors} ({paper.year})
                    </div>
                    <div className="text-stone-600 font-serif text-sm italic mt-1">
                      "{paper.title}" — {paper.venue}
                    </div>
                    <p className="text-stone-500 font-serif text-xs mt-2">{paper.contribution}</p>
                    {paper.metrics && (
                      <div className="mt-2 inline-block px-2 py-1 bg-emerald-100 rounded text-xs font-mono text-emerald-700">
                        {paper.metrics}
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-2 text-xs text-emerald-600 font-serif">
                  <strong>Relevance:</strong> {paper.relevance}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== 2.2: Prior Approaches ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-600">2.2</span> Prior Approaches by Method
        </h3>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          {priorApproaches.map((approach) => {
            const IconComponent = approach.icon;
            return (
              <button
                key={approach.category}
                onClick={() => setActiveCategory(approach.category)}
                className={`px-4 py-2 rounded-lg font-serif text-sm transition-all flex items-center gap-2
                  ${activeCategory === approach.category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'}`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{approach.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Content */}
        {activeApproach && (
          <div className={`rounded-xl p-6 border shadow-sm mb-8 ${colorMap[activeApproach.color].bg} ${colorMap[activeApproach.color].border}`}>
            <h4 className={`font-serif font-bold mb-4 flex items-center gap-2 ${colorMap[activeApproach.color].text}`}>
              {React.createElement(activeApproach.icon, { className: 'w-5 h-5' })}
              {activeApproach.category}
            </h4>

            <div className="space-y-3">
              {activeApproach.papers.map((paper, i) => (
                <div key={i} className="p-4 bg-white rounded-lg border border-stone-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-serif font-semibold text-stone-800 text-sm">
                        {paper.authors} ({paper.year})
                      </div>
                      <div className="text-stone-600 font-serif text-sm">
                        "{paper.title}" — <span className="text-stone-400">{paper.venue}</span>
                      </div>
                    </div>
                    {paper.citations && (
                      <span className={`px-2 py-1 rounded text-xs font-medium ${colorMap[activeApproach.color].badge} ${colorMap[activeApproach.color].text}`}>
                        {paper.citations} citations
                      </span>
                    )}
                  </div>
                  <div className={`mt-2 text-sm font-serif ${colorMap[activeApproach.color].text}`}>
                    <strong>Key Insight:</strong> {paper.key}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <InsightBox type="discovery">
          <strong>Evolution of Methods:</strong> From Simon Funk's 2006 blog post introducing SGD for matrix factorization,
          to the 2017 Neural CF papers, the field has moved toward learned representations. Our work combines
          these advances with gradient boosting for optimal feature combination.
        </InsightBox>

        {/* ===== 2.3: Comparison with Prior Work ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">2.3</span> Comparison with Prior Work
        </h3>

        {/* Benchmark Visualization */}
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <h4 className="font-serif font-semibold text-stone-700 mb-4">RMSE Benchmarks Across Domains</h4>
          <p className="text-sm text-stone-500 font-serif mb-4">
            Comparing our results with published benchmarks on Netflix and Amazon datasets (1-5 rating scale).
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={benchmarkData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis type="number" domain={[0, 1.2]} stroke="#78716c" fontFamily="serif" />
              <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={120} fontSize={11} />
              <Tooltip
                contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
                formatter={(value) => [value.toFixed(4), 'RMSE']}
              />
              <ReferenceLine x={1.0} stroke="#ef4444" strokeDasharray="5 5" label={{ value: '1.0', fill: '#ef4444', fontSize: 10 }} />
              <Bar dataKey="rmse" radius={[0, 4, 4, 0]}>
                {benchmarkData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.type === 'ours' ? '#22c55e' :
                      entry.type === 'prior' ? '#8b5cf6' :
                      '#78716c'
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4 text-xs font-serif">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-stone-500"></div>
              <span>Baselines</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-purple-500"></div>
              <span>Prior Work</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-500"></div>
              <span>Our Results</span>
            </div>
          </div>
        </div>

        {/* Detailed Comparison Table */}
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <h4 className="font-serif font-semibold text-stone-700 mb-4">Methodological Comparison</h4>
          <div className="overflow-x-auto">
            <table className="w-full font-serif text-sm">
              <thead>
                <tr className="border-b-2 border-stone-200">
                  <th className="text-left py-3 px-3 text-stone-600">Aspect</th>
                  <th className="text-left py-3 px-3 text-stone-600">Prior Work</th>
                  <th className="text-left py-3 px-3 text-stone-600">Our Approach</th>
                  <th className="text-left py-3 px-3 text-stone-600">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, i) => (
                  <tr key={i} className="border-b border-stone-100">
                    <td className="py-3 px-3 font-medium text-stone-800">{row.aspect}</td>
                    <td className="py-3 px-3 text-stone-600">{row.priorWork}</td>
                    <td className="py-3 px-3 text-emerald-700">{row.ourApproach}</td>
                    <td className="py-3 px-3 text-emerald-600 font-medium">{row.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl p-6 border border-emerald-200">
          <h4 className="font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            Key Takeaways from Literature
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-bold">1</div>
              <div>
                <h5 className="font-serif font-semibold text-stone-700 text-sm">Hybrid Beats Pure Methods</h5>
                <p className="text-stone-500 font-serif text-xs mt-1">
                  Burke (2002) and recent work confirm that meta-level hybrids combining CF with content features
                  consistently outperform single-technique approaches.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-bold">2</div>
              <div>
                <h5 className="font-serif font-semibold text-stone-700 text-sm">Text Features Add 2-10% Improvement</h5>
                <p className="text-stone-500 font-serif text-xs mt-1">
                  McAuley's HFT model showed 5-10% MSE improvement from text. Our sentiment features follow this paradigm
                  with simpler, rule-based extraction.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-bold">3</div>
              <div>
                <h5 className="font-serif font-semibold text-stone-700 text-sm">XGBoost + Neural Ensembles Excel</h5>
                <p className="text-stone-500 font-serif text-xs mt-1">
                  Shwartz-Ziv & Armon (2021) found XGBoost + deep learning ensembles outperform either alone—validating
                  our ensemble strategy.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-bold">4</div>
              <div>
                <h5 className="font-serif font-semibold text-stone-700 text-sm">Our Results Are Competitive</h5>
                <p className="text-stone-500 font-serif text-xs mt-1">
                  Our 0.5356 RMSE (50.7% improvement) is substantially better than published Amazon baselines (0.98-1.19)
                  and competitive with Netflix Prize methods.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RelatedWorkSection;
