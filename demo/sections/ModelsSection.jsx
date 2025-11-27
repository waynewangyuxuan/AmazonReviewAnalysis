import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend
} from 'recharts';
import { ChapterMarker, InsightBox, CodeSnippet } from '../components';
import {
  modelResults, xgbFeatureImportance, learningCurves,
  xgbHyperparameters, codeSnippets, cellReferences
} from '../data';

const ModelsSection = () => {
  const [activeModel, setActiveModel] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'svd', label: 'Neural SVD' },
    { id: 'hybrid', label: 'Two-Stage Hybrid' },
    { id: 'xgboost', label: 'XGBoost' },
    { id: 'dnn', label: 'End-to-End DNN' },
    { id: 'learning', label: 'Learning Curves' },
  ];

  // Learning curves are now in {epoch, train, val} format directly

  return (
    <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #ecfdf5 0%, #f5f5f4 50%, #ecfdf5 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <ChapterMarker number="4" title="The Models" />

        <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
          <p className="text-stone-700">
            We developed a progression of increasingly sophisticated models,
            from a simple baseline to a powerful ensemble that achieves
            <strong className="text-emerald-700"> 50.3% improvement</strong>.
          </p>
        </div>

        {/* Model Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveModel(tab.id)}
              className={`px-4 py-2 rounded-full font-serif text-sm transition-all
                ${activeModel === tab.id
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white text-stone-600 border border-stone-300 hover:border-emerald-400'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
          {/* Overview Tab */}
          {activeModel === 'overview' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">Model Hierarchy</h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={[...modelResults].reverse()} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis type="number" domain={[0, 1.2]} stroke="#78716c" fontFamily="serif" />
                  <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={140} fontSize={12} />
                  <Tooltip
                    contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
                    formatter={(v) => [v.toFixed(4), 'Test RMSE']}
                  />
                  <Bar dataKey="rmse" radius={[0, 4, 4, 0]}>
                    {[...modelResults].reverse().map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* SVD Tab */}
          {activeModel === 'svd' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">Neural Matrix Factorization</h3>
              <p className="text-stone-600 font-serif mb-4">
                Pure collaborative filtering using learned embeddings. The foundation of our approach.
              </p>

              <div className="p-4 bg-stone-50 rounded-lg mb-4 font-mono text-center text-lg">
                <span className="text-purple-600">r̂</span>
                <span className="text-stone-500"> = μ + </span>
                <span className="text-blue-600">b<sub>u</sub></span>
                <span className="text-stone-500"> + </span>
                <span className="text-emerald-600">b<sub>i</sub></span>
                <span className="text-stone-500"> + </span>
                <span className="text-amber-600">P<sub>u</sub></span>
                <span className="text-stone-500"> · </span>
                <span className="text-pink-600">Q<sub>i</sub></span>
              </div>

              <CodeSnippet
                title="MatrixFactorization Class"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.matrixFactorization}
              />

              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="font-serif font-bold text-purple-700">50</div>
                  <div className="text-xs text-stone-500">Embedding Dim</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-serif font-bold text-blue-700">0.6769</div>
                  <div className="text-xs text-stone-500">Test RMSE</div>
                </div>
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <div className="font-serif font-bold text-emerald-700">37.7%</div>
                  <div className="text-xs text-stone-500">Improvement</div>
                </div>
              </div>
            </div>
          )}

          {/* Hybrid Tab */}
          {activeModel === 'hybrid' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">Two-Stage Hybrid Architecture</h3>
              <p className="text-stone-600 font-serif mb-4">
                The key insight: train SVD first, then combine its predictions with content features in a meta-model.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 my-6 p-4 bg-stone-50 rounded-lg">
                <div className="p-3 bg-purple-100 rounded-lg text-center">
                  <div className="font-serif font-bold text-purple-700">Stage 1</div>
                  <div className="text-xs text-stone-500">Train Neural SVD</div>
                </div>
                <div className="text-2xl text-stone-400">→</div>
                <div className="p-3 bg-blue-100 rounded-lg text-center">
                  <div className="font-serif font-bold text-blue-700">Extract</div>
                  <div className="text-xs text-stone-500">SVD Predictions</div>
                </div>
                <div className="text-2xl text-stone-400">→</div>
                <div className="p-3 bg-emerald-100 rounded-lg text-center">
                  <div className="font-serif font-bold text-emerald-700">Stage 2</div>
                  <div className="text-xs text-stone-500">Meta-Model</div>
                </div>
              </div>

              <InsightBox type="critical">
                <strong>Critical Bug We Fixed:</strong> DataLoader shuffling caused SVD predictions to be misaligned with features!
                Using <code>evaluate_model()</code> with a shuffled DataLoader produces garbage hybrid models.
              </InsightBox>

              <CodeSnippet
                title="The Bug Fix: Aligned Predictions"
                cellRef={cellReferences.bugFix}
                code={codeSnippets.alignmentBugFix}
              />
            </div>
          )}

          {/* XGBoost Tab */}
          {activeModel === 'xgboost' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">XGBoost Hybrid</h3>
              <p className="text-stone-600 font-serif mb-4">
                Non-linear meta-model using gradient boosting. Our best single model!
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Feature Importance</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={xgbFeatureImportance} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis type="number" domain={[0, 1]} stroke="#78716c" fontFamily="serif" />
                      <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={100} fontSize={11} />
                      <Tooltip
                        contentStyle={{ fontFamily: 'serif' }}
                        formatter={(v) => [(v * 100).toFixed(1) + '%', 'Importance']}
                      />
                      <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                        {xgbFeatureImportance.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-stone-500 font-serif mt-2">
                    SVD captures <strong>84%</strong> of signal — content features add refinement.
                  </p>
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Best Hyperparameters</h4>
                  <div className="space-y-2">
                    {Object.entries(xgbHyperparameters).slice(0, 4).map(([param, value], i) => (
                      <div key={i} className="flex justify-between p-2 bg-stone-50 rounded text-sm font-mono">
                        <span className="text-stone-500">{param}</span>
                        <span className="text-emerald-700 font-bold">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-emerald-50 rounded-lg text-center">
                    <div className="font-serif font-bold text-emerald-700 text-2xl">0.5581</div>
                    <div className="text-xs text-emerald-600">Test RMSE (48.6% improvement)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DNN Tab */}
          {activeModel === 'dnn' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">End-to-End Neural Hybrid</h3>
              <p className="text-stone-600 font-serif mb-4">
                Alternative approach: Learn embeddings and feature combination jointly in a single network.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  {[
                    { layer: 'User Embedding', dim: '50', bg: 'bg-purple-50', border: 'border-purple-200' },
                    { layer: 'Item Embedding', dim: '50', bg: 'bg-blue-50', border: 'border-blue-200' },
                    { layer: 'Side Features', dim: '3', bg: 'bg-emerald-50', border: 'border-emerald-200' },
                    { layer: 'Concat + BatchNorm', dim: '103', bg: 'bg-stone-50', border: 'border-stone-200' },
                    { layer: 'Dense + ReLU + Dropout', dim: '64', bg: 'bg-cyan-50', border: 'border-cyan-200' },
                    { layer: 'Dense + ReLU + Dropout', dim: '32', bg: 'bg-cyan-50', border: 'border-cyan-200' },
                    { layer: 'Output', dim: '1', bg: 'bg-amber-50', border: 'border-amber-200' },
                  ].map((l, i) => (
                    <div key={i} className={`p-2 ${l.bg} rounded border ${l.border} flex justify-between text-sm`}>
                      <span className="text-stone-700 font-serif">{l.layer}</span>
                      <span className="text-stone-500 font-mono">{l.dim}d</span>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Learning Curves</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={learningCurves.dnnTuned}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontFamily="serif" />
                      <YAxis domain={[0.4, 1.0]} stroke="#78716c" fontFamily="serif" />
                      <Tooltip contentStyle={{ fontFamily: 'serif' }} />
                      <Legend />
                      <Line type="monotone" dataKey="train" stroke="#14b8a6" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Validation" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Learning Curves Comparison Tab */}
          {activeModel === 'learning' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">Training Dynamics Comparison</h3>
              <p className="text-stone-600 font-serif mb-4">
                Compare how different neural models converge during training.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Neural SVD Learning Curve */}
                <div className="p-4 bg-stone-50 rounded-lg">
                  <h4 className="font-serif font-semibold text-purple-700 mb-3">Neural SVD (20 epochs)</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={learningCurves.svd}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontSize={10} />
                      <YAxis domain={[0.5, 1.2]} stroke="#78716c" fontSize={10} />
                      <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                      <Line type="monotone" dataKey="train" stroke="#8b5cf6" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Val" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-stone-500 mt-2">Final: Train 0.54, Val 0.67</p>
                </div>

                {/* Neural FM Learning Curve */}
                <div className="p-4 bg-stone-50 rounded-lg">
                  <h4 className="font-serif font-semibold text-pink-700 mb-3">Neural FM (15 epochs)</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={learningCurves.nfm}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontSize={10} />
                      <YAxis domain={[0.4, 2.0]} stroke="#78716c" fontSize={10} />
                      <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                      <Line type="monotone" dataKey="train" stroke="#ec4899" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Val" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-stone-500 mt-2">Final: Train 0.45, Val 0.68</p>
                </div>

                {/* DNN Basic Learning Curve */}
                <div className="p-4 bg-stone-50 rounded-lg">
                  <h4 className="font-serif font-semibold text-cyan-700 mb-3">DNN Basic (15 epochs)</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={learningCurves.dnnBasic}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontSize={10} />
                      <YAxis domain={[0.4, 1.0]} stroke="#78716c" fontSize={10} />
                      <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                      <Line type="monotone" dataKey="train" stroke="#06b6d4" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Val" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-stone-500 mt-2">Final: Train 0.45, Val 0.59</p>
                </div>

                {/* DNN Tuned Learning Curve */}
                <div className="p-4 bg-stone-50 rounded-lg">
                  <h4 className="font-serif font-semibold text-teal-700 mb-3">DNN Tuned (20 epochs)</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={learningCurves.dnnTuned}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontSize={10} />
                      <YAxis domain={[0.4, 1.0]} stroke="#78716c" fontSize={10} />
                      <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                      <Line type="monotone" dataKey="train" stroke="#14b8a6" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Val" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-stone-500 mt-2">Final: Train 0.55, Val 0.59</p>
                </div>
              </div>

              <InsightBox type="insight">
                <strong>Key Observation:</strong> Neural FM shows high initial variance but converges well.
                DNN models show clear train/val gap indicating some overfitting — addressed with dropout.
              </InsightBox>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModelsSection;
