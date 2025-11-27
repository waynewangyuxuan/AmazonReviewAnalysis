import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, LineChart, Line,
  ScatterChart, Scatter, ReferenceLine, AreaChart, Area,
  ComposedChart, Cell
} from 'recharts';
import { ChapterMarker, InsightBox } from '../components';
import { Trophy, AlertTriangle, Lightbulb, ExternalLink } from 'lucide-react';
import {
  modelResults, errorByRating, learningCurves,
  residualStats, residualHistograms, predVsActual,
  xgbFeatureImportance, linearCoefficients
} from '../data';
import { COLAB_URL } from '../utils/constants';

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

const ResultsSection = () => {
  const [activeModel, setActiveModel] = useState('xgboost');

  const sortedResults = [...modelResults].sort((a, b) => a.rmse - b.rmse);
  const bestModel = sortedResults[0];
  const baselineRmse = modelResults.find(m => m.name.includes('Baseline'))?.rmse || 1.086;

  // Transform errorByRating for chart compatibility
  const errorChartData = errorByRating.map(d => ({
    rating: `${d.rating}★`,
    XGBoost: d.xgbMean,
    DNN: d.dnnMean,
    SVD: d.svdMean,
    count: d.count,
  }));

  // Prepare improvement data
  const improvementData = sortedResults.map(m => ({
    name: m.shortName || m.name.split(' ')[0],
    fullName: m.name,
    rmse: m.rmse,
    improvement: m.improvement,
    color: m.name.includes('Ensemble') ? '#22c55e' :
           m.name.includes('XGBoost') ? '#16a34a' :
           m.name.includes('DNN') ? '#14b8a6' :
           m.name.includes('Neural FM') ? '#0ea5e9' :
           m.name.includes('SVD') ? '#8b5cf6' :
           m.name.includes('Linear') ? '#f59e0b' :
           '#78716c'
  }));

  // Prepare learning curves data - combine all models for comparison
  const maxEpochs = Math.max(
    learningCurves.svd.length,
    learningCurves.dnnBasic.length,
    learningCurves.dnnTuned.length,
    learningCurves.nfm.length
  );

  const learningCurveData = Array.from({ length: maxEpochs }, (_, i) => ({
    epoch: i + 1,
    svdVal: learningCurves.svd[i]?.val,
    dnnBasicVal: learningCurves.dnnBasic[i]?.val,
    dnnTunedVal: learningCurves.dnnTuned[i]?.val,
    nfmVal: learningCurves.nfm[i]?.val,
  }));

  // Prepare scatter plot data with jitter for better visibility
  const scatterData = predVsActual.map((d, i) => ({
    ...d,
    jitter: (Math.random() - 0.5) * 0.2
  }));

  return (
    <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f5f5f4 0%, #ecfdf5 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <ChapterMarker number="4" title="Results & Analysis" />

        <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
          <p className="text-stone-700">
            Comprehensive evaluation of all models on the held-out test set (26,129 samples).
            Our <strong>Ensemble model</strong> achieves the best performance with
            a test RMSE of <strong className="text-emerald-700">{bestModel.rmse.toFixed(4)}</strong>,
            representing a <strong className="text-emerald-700">{bestModel.improvement.toFixed(1)}%</strong> improvement
            over the global mean baseline.
          </p>
        </div>

        {/* ===== 4.1: Winner Announcement ===== */}
        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-2xl p-8 border-2 border-emerald-300 shadow-lg mb-12 text-center">
          <div className="mb-4">
            <Trophy className="w-12 h-12 text-yellow-500 mx-auto" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2">Best Model: {bestModel.name}</h3>
          <p className="text-stone-600 font-serif mb-6">{bestModel.type}</p>
          <div className="flex justify-center gap-12">
            <div>
              <div className="text-4xl font-serif font-bold text-emerald-700">{bestModel.rmse.toFixed(4)}</div>
              <div className="text-sm text-stone-500">Test RMSE</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-emerald-700">{bestModel.improvement.toFixed(1)}%</div>
              <div className="text-sm text-stone-500">vs Baseline</div>
            </div>
          </div>
        </div>

        {/* ===== 4.2: Model Performance Comparison ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-600">4.1</span> Model Performance Comparison
        </h3>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* RMSE Bar Chart */}
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-semibold text-stone-700 mb-4">Test RMSE (Lower is Better)</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={improvementData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis type="number" domain={[0.5, 1.2]} stroke="#78716c" fontFamily="serif" />
                <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={100} />
                <Tooltip
                  contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
                  formatter={(value) => [value.toFixed(4), 'RMSE']}
                  labelFormatter={(label) => improvementData.find(d => d.name === label)?.fullName}
                />
                <ReferenceLine x={baselineRmse} stroke="#ef4444" strokeDasharray="5 5" label={{ value: 'Baseline', fill: '#ef4444', fontSize: 11 }} />
                <Bar dataKey="rmse" radius={[0, 4, 4, 0]}>
                  {improvementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Improvement Over Baseline */}
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-semibold text-stone-700 mb-4">Improvement Over Baseline (%)</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={improvementData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis type="number" domain={[0, 55]} stroke="#78716c" fontFamily="serif" />
                <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={100} />
                <Tooltip
                  contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
                  formatter={(value) => [`${value.toFixed(1)}%`, 'Improvement']}
                />
                <Bar dataKey="improvement" radius={[0, 4, 4, 0]}>
                  {improvementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ===== 4.3: Complete Leaderboard ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-600">4.2</span> Complete Leaderboard
        </h3>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-12">
          <div className="overflow-x-auto">
            <table className="w-full font-serif">
              <thead>
                <tr className="border-b-2 border-stone-200">
                  <th className="text-left py-3 px-4 text-stone-600">Rank</th>
                  <th className="text-left py-3 px-4 text-stone-600">Model</th>
                  <th className="text-left py-3 px-4 text-stone-600">Type</th>
                  <th className="text-right py-3 px-4 text-stone-600">Test RMSE</th>
                  <th className="text-right py-3 px-4 text-stone-600">Improvement</th>
                </tr>
              </thead>
              <tbody>
                {sortedResults.map((m, i) => (
                  <tr key={i} className={`border-b border-stone-100 ${i === 0 ? 'bg-emerald-50' : ''}`}>
                    <td className="py-3 px-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                        ${i === 0 ? 'bg-yellow-400 text-white' :
                          i === 1 ? 'bg-gray-300 text-white' :
                          i === 2 ? 'bg-amber-600 text-white' :
                          'bg-stone-200 text-stone-500'}`}>
                        {i + 1}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-stone-800">{m.name}</td>
                    <td className="py-3 px-4 text-sm text-stone-500">{m.type}</td>
                    <td className="py-3 px-4 text-right font-mono">{m.rmse.toFixed(4)}</td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-emerald-600 font-medium">↑{m.improvement.toFixed(1)}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== 4.4: Learning Curves ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-600">4.3</span> Learning Curves Comparison
        </h3>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <p className="text-sm text-stone-600 font-serif mb-4">
            Validation RMSE across training epochs for all neural models. Early stopping prevents overfitting.
          </p>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={learningCurveData} margin={{ top: 10, right: 20, bottom: 50, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis dataKey="epoch" stroke="#78716c" fontFamily="serif" label={{ value: 'Epoch', position: 'insideBottom', offset: -5 }} />
              <YAxis stroke="#78716c" fontFamily="serif" domain={[0.55, 1.7]} label={{ value: 'Validation RMSE', angle: -90, position: 'insideLeft' }} />
              <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }} />
              <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: 20 }} />
              <Line type="monotone" dataKey="svdVal" stroke="#8b5cf6" strokeWidth={2} name="Neural SVD" dot={false} />
              <Line type="monotone" dataKey="dnnBasicVal" stroke="#14b8a6" strokeWidth={2} name="DNN Basic" dot={false} />
              <Line type="monotone" dataKey="dnnTunedVal" stroke="#0ea5e9" strokeWidth={2} name="DNN Tuned" dot={false} />
              <Line type="monotone" dataKey="nfmVal" stroke="#f59e0b" strokeWidth={2} name="Neural FM" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <InsightBox type="discovery">
          <strong>Key Observation:</strong> DNN models converge faster and achieve lower validation RMSE than pure
          matrix factorization (Neural SVD). The tuned DNN with regularization shows more stable convergence.
        </InsightBox>

        {/* ===== 4.5: Error by Star Rating ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">4.4</span> Error Analysis by Star Rating
        </h3>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-semibold text-stone-700 mb-4">Mean Absolute Error by Rating</h4>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={errorChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="rating" stroke="#78716c" fontFamily="serif" />
                <YAxis stroke="#78716c" fontFamily="serif" domain={[0, 1.8]} />
                <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }} />
                <Legend />
                <Bar dataKey="XGBoost" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="DNN" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="SVD" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-semibold text-stone-700 mb-4">Sample Count by Rating</h4>
            <div className="space-y-3">
              {errorByRating.map((d, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="font-mono text-sm w-8">{d.rating}★</span>
                  <div className="flex-1 bg-stone-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(d.count / Math.max(...errorByRating.map(x => x.count))) * 100}%`,
                        background: d.rating === 5 ? '#16a34a' : d.rating === 4 ? '#65a30d' : d.rating === 3 ? '#ca8a04' : d.rating === 2 ? '#ea580c' : '#dc2626'
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs text-stone-500 w-16 text-right">{d.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-stone-500 mt-4 font-serif">
              1★ and 2★ reviews are minority classes, explaining higher prediction errors
            </p>
          </div>
        </div>

        {/* ===== 4.6: Residual Analysis ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">4.5</span> Residual Analysis
        </h3>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <div className="flex gap-2 mb-4">
            {['neural_svd', 'xgboost', 'dnn_tuned'].map(model => (
              <button
                key={model}
                onClick={() => setActiveModel(model)}
                className={`px-4 py-2 rounded-lg font-serif text-sm transition-all
                  ${activeModel === model
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
              >
                {model === 'neural_svd' ? 'Neural SVD' : model === 'xgboost' ? 'XGBoost' : 'DNN Tuned'}
              </button>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={residualHistograms[activeModel]} margin={{ top: 10, right: 20, bottom: 30, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis
                dataKey="x"
                stroke="#78716c"
                fontFamily="serif"
                tickFormatter={(v) => v.toFixed(1)}
                label={{ value: 'Residual (Predicted - Actual)', position: 'insideBottom', offset: -10 }}
              />
              <YAxis stroke="#78716c" fontFamily="serif" label={{ value: 'Density', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
                formatter={(value) => [value.toFixed(4), 'Density']}
                labelFormatter={(label) => `Residual: ${Number(label).toFixed(2)}`}
              />
              <ReferenceLine x={0} stroke="#ef4444" strokeDasharray="5 5" />
              <Area
                type="monotone"
                dataKey="y"
                stroke={activeModel === 'xgboost' ? '#22c55e' : activeModel === 'dnn_tuned' ? '#14b8a6' : '#8b5cf6'}
                fill={activeModel === 'xgboost' ? '#22c55e' : activeModel === 'dnn_tuned' ? '#14b8a6' : '#8b5cf6'}
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>

          {/* Residual Statistics */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-stone-100">
            {residualStats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-sm font-medium text-stone-700 mb-2">{stat.model}</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-stone-50 p-2 rounded">
                    <div className="text-stone-500">Mean</div>
                    <div className="font-mono">{stat.mean.toFixed(4)}</div>
                  </div>
                  <div className="bg-stone-50 p-2 rounded">
                    <div className="text-stone-500">Std</div>
                    <div className="font-mono">{stat.std.toFixed(4)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== 4.7: Predicted vs Actual ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">4.6</span> Predicted vs Actual Ratings
        </h3>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { key: 'svdPred', name: 'Neural SVD', color: '#8b5cf6' },
            { key: 'xgbPred', name: 'XGBoost Hybrid', color: '#22c55e' },
            { key: 'dnnPred', name: 'DNN Tuned', color: '#14b8a6' }
          ].map(({ key, name, color }) => (
            <div key={key} className="bg-white rounded-xl p-4 border border-stone-200 shadow-sm">
              <h4 className="font-serif font-semibold text-stone-700 mb-3 text-sm">{name}</h4>
              <ResponsiveContainer width="100%" height={200}>
                <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis
                    dataKey="actual"
                    type="number"
                    domain={[0.5, 5.5]}
                    stroke="#78716c"
                    fontFamily="serif"
                    fontSize={10}
                    label={{ value: 'Actual', position: 'bottom', offset: 0, fontSize: 10 }}
                  />
                  <YAxis
                    dataKey={key}
                    type="number"
                    domain={[0.5, 5.5]}
                    stroke="#78716c"
                    fontFamily="serif"
                    fontSize={10}
                    label={{ value: 'Pred', angle: -90, position: 'insideLeft', fontSize: 10 }}
                  />
                  <ReferenceLine
                    segment={[{ x: 1, y: 1 }, { x: 5, y: 5 }]}
                    stroke="#ef4444"
                    strokeDasharray="5 5"
                  />
                  <Scatter data={scatterData} fill={color} fillOpacity={0.6} />
                </ScatterChart>
              </ResponsiveContainer>
              <p className="text-xs text-stone-500 text-center mt-1">
                Perfect predictions lie on the red diagonal
              </p>
            </div>
          ))}
        </div>

        {/* ===== 4.8: Feature Importance ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">4.7</span> Feature Importance Analysis
        </h3>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* XGBoost Feature Importance */}
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-semibold text-stone-700 mb-4">XGBoost Feature Importance</h4>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={xgbFeatureImportance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis type="number" stroke="#78716c" fontFamily="serif" />
                <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={120} fontSize={11} />
                <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }} />
                <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                  {xgbFeatureImportance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Linear Hybrid Coefficients */}
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-semibold text-stone-700 mb-4">Linear Hybrid Coefficients</h4>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={linearCoefficients} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis type="number" stroke="#78716c" fontFamily="serif" />
                <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={120} fontSize={11} />
                <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }} />
                <ReferenceLine x={0} stroke="#78716c" />
                <Bar dataKey="coef" radius={[0, 4, 4, 0]}>
                  {linearCoefficients.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <InsightBox type="discovery">
          <strong>Feature Analysis:</strong> User/item biases from Neural SVD are the most important features,
          confirming that collaborative filtering captures essential preference patterns. Content features
          (helpfulness, review length) provide modest additional signal.
        </InsightBox>

        {/* ===== 4.9: Summary Dashboard ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">4.8</span> Summary Dashboard
        </h3>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm text-center">
            <div className="text-3xl font-bold text-emerald-600 font-serif">{modelResults.length}</div>
            <div className="text-sm text-stone-500 mt-1">Models Evaluated</div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm text-center">
            <div className="text-3xl font-bold text-emerald-600 font-serif">{bestModel.rmse.toFixed(4)}</div>
            <div className="text-sm text-stone-500 mt-1">Best RMSE</div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm text-center">
            <div className="text-3xl font-bold text-emerald-600 font-serif">{bestModel.improvement.toFixed(1)}%</div>
            <div className="text-sm text-stone-500 mt-1">Best Improvement</div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm text-center">
            <div className="text-3xl font-bold text-emerald-600 font-serif">26,129</div>
            <div className="text-sm text-stone-500 mt-1">Test Samples</div>
          </div>
        </div>

        {/* Key Findings */}
        <div className="bg-gradient-to-r from-stone-50 to-stone-100 rounded-xl p-6 border border-stone-200">
          <h4 className="font-serif font-bold text-stone-800 mb-4">Key Findings</h4>
          <div className="space-y-3 font-serif text-stone-700">
            <div className="flex gap-3">
              <span className="text-emerald-600 font-bold">1.</span>
              <span><strong>Two-stage hybrids outperform end-to-end:</strong> XGBoost Hybrid (0.5681) beats DNN Tuned (0.5990),
              suggesting that careful feature engineering with tree-based meta-learners is more effective than pure neural approaches.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-emerald-600 font-bold">2.</span>
              <span><strong>Ensemble provides marginal gains:</strong> Simple averaging of XGBoost + DNN gives a small boost (0.5653),
              indicating complementary error patterns between the models.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-emerald-600 font-bold">3.</span>
              <span><strong>Minority class challenge:</strong> 1★ and 2★ reviews have significantly higher MAE due to
              class imbalance (only 12.7% of data). Future work could explore class weighting or sampling strategies.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-emerald-600 font-bold">4.</span>
              <span><strong>Collaborative filtering dominates:</strong> User/item embeddings from Neural SVD are the most important
              features, confirming that interaction patterns are more predictive than content alone.</span>
            </div>
          </div>
        </div>

        {/* ===== 4.9: Limitations ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 mt-12 flex items-center gap-2">
          <span className="text-emerald-600">4.9</span> Limitations
        </h3>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            {limitations.map((item, i) => (
              <div key={i} className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 text-sm">{item.title}</h4>
                  <p className="text-stone-500 font-serif text-xs mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== 4.10: Future Work ===== */}
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-600">4.10</span> Future Work
        </h3>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            {futureWork.map((item, i) => (
              <div key={i} className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 text-sm">{item.title}</h4>
                  <p className="text-stone-500 font-serif text-xs mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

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
};

export default ResultsSection;
