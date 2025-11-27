import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend,
  ComposedChart, ReferenceLine
} from 'recharts';
import { ChapterMarker, InsightBox, CodeSnippet } from '../components';
import {
  Target, ClipboardList, TrendingDown, Grid3X3, Link2, Brain, Trophy, FileText
} from 'lucide-react';
import {
  modelResults, xgbFeatureImportance, learningCurves,
  xgbHyperparameters, codeSnippets, cellReferences
} from '../data';

// Training Log display component
const TrainingLog = ({ title, log }) => (
  <div className="mt-4">
    <div className="flex items-center gap-2 mb-2">
      <FileText className="w-4 h-4 text-amber-600" />
      <span className="font-serif font-semibold text-stone-700 text-sm">{title}</span>
    </div>
    <pre className="bg-stone-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto font-mono whitespace-pre-wrap">
      {log}
    </pre>
  </div>
);

const ModelsSection = () => {
  const [activeSection, setActiveSection] = useState('formulation');

  const sections = [
    { id: 'formulation', label: '3.0 Problem', icon: Target },
    { id: 'approaches', label: '3.1 Approaches', icon: ClipboardList },
    { id: 'baseline', label: '3.2 Baseline', icon: TrendingDown },
    { id: 'svd', label: '3.3 Neural SVD', icon: Grid3X3 },
    { id: 'hybrid', label: '3.4 Hybrids', icon: Link2 },
    { id: 'dnn', label: '3.5 Deep Learning', icon: Brain },
    { id: 'ensemble', label: '3.6 Ensemble', icon: Trophy },
  ];

  // Model comparison data with pros/cons
  const modelApproaches = [
    {
      name: 'Content-Only',
      type: 'Baseline',
      complexity: 'Low',
      training: '< 1 sec',
      rmse: 1.0857,
      pros: ['Simple, interpretable', 'Fast training', 'No cold-start for items'],
      cons: ['Ignores user preferences', 'Cannot personalize', 'Limited by feature quality'],
    },
    {
      name: 'Neural SVD',
      type: 'Collaborative Filtering',
      complexity: 'Medium',
      training: '~2 min',
      rmse: 0.6788,
      pros: ['Captures latent preferences', 'Personalizes recommendations', 'Scales well'],
      cons: ['Cold-start problem', 'Ignores content', 'Needs sufficient interactions'],
    },
    {
      name: 'XGBoost Hybrid',
      type: 'Two-Stage Hybrid',
      complexity: 'Medium-High',
      training: '~5 min',
      rmse: 0.5605,
      pros: ['Best single model', 'Handles non-linearity', 'Feature importance'],
      cons: ['Two-stage complexity', 'Alignment bugs possible', 'Hyperparameter sensitive'],
    },
    {
      name: 'End-to-End DNN',
      type: 'Deep Learning',
      complexity: 'High',
      training: '~10 min',
      rmse: 0.5994,
      pros: ['End-to-end learning', 'Flexible architecture', 'Different error profile'],
      cons: ['More parameters', 'Overfitting risk', 'Harder to interpret'],
    },
    {
      name: 'Ensemble',
      type: 'Model Combination',
      complexity: 'High',
      training: '~15 min total',
      rmse: 0.5356,
      pros: ['Best overall RMSE', 'Reduces variance', 'Robust predictions'],
      cons: ['Multiple models needed', 'Higher inference cost', 'More complexity'],
    },
  ];

  // Model progression for visualization
  const modelProgression = [
    { name: 'Content-Only', rmse: 1.0857, improvement: 0, color: '#94a3b8' },
    { name: 'Neural SVD', rmse: 0.6788, improvement: 37.5, color: '#8b5cf6' },
    { name: 'Linear Hybrid', rmse: 0.6302, improvement: 41.9, color: '#3b82f6' },
    { name: 'XGBoost Hybrid', rmse: 0.5605, improvement: 48.4, color: '#22c55e' },
    { name: 'DNN (Tuned)', rmse: 0.5994, improvement: 44.8, color: '#14b8a6' },
    { name: 'Ensemble', rmse: 0.5356, improvement: 50.7, color: '#16a34a' },
  ];

  return (
    <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #ecfdf5 0%, #f5f5f4 50%, #ecfdf5 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <ChapterMarker number="3" title="The Models" />

        <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
          <p className="text-stone-700">
            This chapter covers our modeling approach: problem formulation, model selection rationale,
            implementation details, and comparative analysis achieving
            <strong className="text-emerald-700"> 50.7% RMSE improvement</strong> over baseline.
          </p>
        </div>

        {/* Section Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {sections.map((section) => {
            const IconComponent = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-3 py-2 rounded-full font-serif text-sm transition-all flex items-center gap-1.5
                  ${activeSection === section.id
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-stone-600 border border-stone-300 hover:border-emerald-400'}`}
              >
                <IconComponent className="w-4 h-4" />
                <span className="hidden sm:inline">{section.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">

          {/* ===== PROBLEM FORMULATION ===== */}
          {activeSection === 'formulation' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">3.0 Problem Formulation</h3>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Task Definition</h4>
                  <div className="p-4 bg-stone-50 rounded-lg space-y-3">
                    <div>
                      <div className="text-xs text-stone-400 uppercase tracking-wide">Task Type</div>
                      <div className="font-mono text-emerald-700">Regression (Rating Prediction)</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 uppercase tracking-wide">Input</div>
                      <div className="font-mono text-stone-700">(user_id, item_id, content_features)</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 uppercase tracking-wide">Output</div>
                      <div className="font-mono text-stone-700">predicted_rating ∈ [1, 5]</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 uppercase tracking-wide">Optimization</div>
                      <div className="font-mono text-stone-700">Minimize MSE Loss</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Feature Space</h4>
                  <div className="space-y-2">
                    {[
                      { feature: 'user_idx', type: 'Categorical', processing: 'Embedding (50d)', color: 'purple' },
                      { feature: 'item_idx', type: 'Categorical', processing: 'Embedding (50d)', color: 'blue' },
                      { feature: 'sentiment', type: 'Continuous', processing: 'VADER [-1, 1]', color: 'emerald' },
                      { feature: 'log_length', type: 'Continuous', processing: 'log(char_count)', color: 'amber' },
                      { feature: 'days_active', type: 'Continuous', processing: 'Normalized', color: 'cyan' },
                    ].map((f, i) => (
                      <div key={i} className={`p-2 bg-${f.color}-50 rounded border border-${f.color}-200 flex justify-between text-sm`}>
                        <span className="font-mono text-stone-700">{f.feature}</span>
                        <span className="text-stone-500">{f.processing}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <CodeSnippet
                title="Problem Formulation"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.problemFormulation}
              />

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-serif font-semibold text-blue-800 mb-2">Loss Function</h4>
                  <div className="font-mono text-center text-lg py-2">
                    L = <span className="text-blue-600">1/n</span> × Σ(<span className="text-emerald-600">y</span> - <span className="text-purple-600">ŷ</span>)²
                  </div>
                  <p className="text-sm text-blue-700 mt-2">
                    Mean Squared Error penalizes large errors more heavily, suitable for continuous rating prediction.
                  </p>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <h4 className="font-serif font-semibold text-amber-800 mb-2">Evaluation Metric</h4>
                  <div className="font-mono text-center text-lg py-2">
                    RMSE = √(<span className="text-amber-600">1/n</span> × Σ(y - ŷ)²)
                  </div>
                  <p className="text-sm text-amber-700 mt-2">
                    Root MSE gives error in original rating scale (stars). Lower is better.
                  </p>
                </div>
              </div>

              <InsightBox type="insight">
                <strong>Why Regression, Not Classification?</strong> Treating ratings as continuous allows
                models to learn ordinal relationships (4★ is closer to 5★ than 2★). Classification would
                treat all misclassifications equally, losing this structure.
              </InsightBox>
            </div>
          )}

          {/* ===== MODEL APPROACHES COMPARISON ===== */}
          {activeSection === 'approaches' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">3.1 Model Approaches: Pros & Cons</h3>

              <p className="text-stone-600 font-serif mb-6">
                We systematically explored four modeling paradigms, each with distinct trade-offs
                in complexity, interpretability, and performance.
              </p>

              {/* Comparison Table */}
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-stone-100">
                      <th className="p-2 text-left font-serif">Model</th>
                      <th className="p-2 text-left font-serif">Type</th>
                      <th className="p-2 text-center font-serif">Complexity</th>
                      <th className="p-2 text-center font-serif">Training</th>
                      <th className="p-2 text-right font-serif">RMSE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelApproaches.map((m, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-stone-50' : ''}>
                        <td className="p-2 font-serif font-medium">{m.name}</td>
                        <td className="p-2 text-stone-500">{m.type}</td>
                        <td className="p-2 text-center">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            m.complexity === 'Low' ? 'bg-green-100 text-green-700' :
                            m.complexity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                            m.complexity === 'Medium-High' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>{m.complexity}</span>
                        </td>
                        <td className="p-2 text-center font-mono text-stone-500">{m.training}</td>
                        <td className="p-2 text-right font-mono font-bold text-emerald-700">{m.rmse.toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pros/Cons Cards */}
              <h4 className="font-serif font-semibold text-stone-700 mb-3">Detailed Trade-offs</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {modelApproaches.slice(0, 4).map((m, i) => (
                  <div key={i} className="p-4 bg-stone-50 rounded-lg">
                    <div className="font-serif font-semibold text-stone-800 mb-2">{m.name}</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <div className="text-emerald-600 font-semibold mb-1">Advantages</div>
                        <ul className="space-y-1">
                          {m.pros.map((p, j) => (
                            <li key={j} className="text-stone-600">+ {p}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-red-600 font-semibold mb-1">Disadvantages</div>
                        <ul className="space-y-1">
                          {m.cons.map((c, j) => (
                            <li key={j} className="text-stone-600">- {c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Model Progression Chart */}
              <h4 className="font-serif font-semibold text-stone-700 mt-6 mb-3">Performance Progression</h4>
              <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={modelProgression} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis type="number" domain={[0, 1.2]} stroke="#78716c" fontFamily="serif" />
                  <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={110} fontSize={11} />
                  <Tooltip
                    contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
                    formatter={(v) => [v.toFixed(4), 'Test RMSE']}
                  />
                  <ReferenceLine x={1.0857} stroke="#dc2626" strokeDasharray="3 3" />
                  <Bar dataKey="rmse" radius={[0, 4, 4, 0]}>
                    {modelProgression.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Bar>
                </ComposedChart>
              </ResponsiveContainer>

              <InsightBox type="discovery">
                <strong>Key Insight:</strong> The jump from Content-Only (1.09) to Neural SVD (0.68)
                accounts for 75% of our total improvement. Collaborative filtering is the foundation;
                everything else is refinement.
              </InsightBox>
            </div>
          )}

          {/* ===== BASELINE MODEL ===== */}
          {activeSection === 'baseline' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">3.2 Baseline: Content-Only Model</h3>
              <p className="text-stone-600 font-serif mb-4">
                <strong>Question:</strong> How well can we predict ratings using <em>only</em> review content features?
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Model Choice: Linear Regression</h4>
                  <div className="p-4 bg-stone-50 rounded-lg space-y-2 text-sm">
                    <p className="text-stone-600">
                      <strong>Why Linear?</strong> As baseline, we want the simplest model that can
                      establish whether content features have any predictive power at all.
                    </p>
                    <ul className="space-y-1 text-stone-500 mt-2">
                      <li>• No hyperparameters to tune</li>
                      <li>• Interpretable coefficients</li>
                      <li>• Fast to train (&lt; 1 second)</li>
                      <li>• Closed-form solution</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Results</h4>
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="text-center mb-3">
                      <div className="text-3xl font-bold text-red-600">1.0857</div>
                      <div className="text-sm text-red-500">Test RMSE</div>
                    </div>
                    <p className="text-sm text-red-700">
                      Predictions are off by ~1 star on average. Content features alone
                      cannot capture user preferences.
                    </p>
                  </div>
                </div>
              </div>

              <CodeSnippet
                title="Content-Only Baseline Implementation"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.contentBaseline}
              />

              <TrainingLog
                title="Training Output"
                log={codeSnippets.baselineTrainingLog}
              />

              <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h4 className="font-serif font-semibold text-amber-800 mb-2">Implementation Discussion</h4>
                <ul className="space-y-2 text-sm text-amber-700">
                  <li><strong>Feature Selection:</strong> We use 3 features: sentiment (r=0.45), log_length (r=-0.12),
                    days_active (r=-0.08). Sentiment dominates but explains only ~20% of variance.</li>
                  <li><strong>No Regularization:</strong> With only 3 features, overfitting is not a concern.
                    Ridge/Lasso would add complexity without benefit.</li>
                  <li><strong>Limitation:</strong> This model predicts the same rating for the same review text,
                    regardless of who wrote it or what product it's for.</li>
                </ul>
              </div>

              <InsightBox type="critical">
                <strong>The Verdict:</strong> Content features capture sentiment but miss <em>personal preferences</em>.
                A user who loves spicy food rates hot sauce 5★; another rates it 1★. Same product, same
                sentiment words, opposite ratings. We need collaborative filtering.
              </InsightBox>
            </div>
          )}

          {/* ===== NEURAL SVD ===== */}
          {activeSection === 'svd' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">3.3 Neural SVD: Collaborative Filtering</h3>
              <p className="text-stone-600 font-serif mb-4">
                <strong>Hypothesis:</strong> User-item interaction patterns contain most of the predictive signal.
              </p>

              {/* SVD Formula */}
              <div className="p-4 bg-purple-50 rounded-lg mb-6">
                <h4 className="font-serif font-semibold text-purple-800 mb-2">The SVD Model</h4>
                <div className="font-mono text-center text-lg py-2">
                  <span className="text-purple-600">r̂<sub>ui</sub></span>
                  <span className="text-stone-500"> = </span>
                  <span className="text-stone-600">μ</span>
                  <span className="text-stone-500"> + </span>
                  <span className="text-blue-600">b<sub>u</sub></span>
                  <span className="text-stone-500"> + </span>
                  <span className="text-emerald-600">b<sub>i</sub></span>
                  <span className="text-stone-500"> + </span>
                  <span className="text-amber-600">P<sub>u</sub></span>
                  <span className="text-stone-500"> · </span>
                  <span className="text-pink-600">Q<sub>i</sub></span>
                </div>
                <div className="grid grid-cols-5 gap-2 mt-3 text-xs text-center">
                  <div><span className="text-stone-600 font-mono">μ</span><br/>Global Mean<br/>(4.19)</div>
                  <div><span className="text-blue-600 font-mono">b<sub>u</sub></span><br/>User Bias<br/>(17,642 params)</div>
                  <div><span className="text-emerald-600 font-mono">b<sub>i</sub></span><br/>Item Bias<br/>(5,000 params)</div>
                  <div><span className="text-amber-600 font-mono">P<sub>u</sub></span><br/>User Embed<br/>(882,100 params)</div>
                  <div><span className="text-pink-600 font-mono">Q<sub>i</sub></span><br/>Item Embed<br/>(250,000 params)</div>
                </div>
              </div>

              <CodeSnippet
                title="Model Definition: MatrixFactorization Class"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.matrixFactorization}
              />

              <CodeSnippet
                title="Training Code"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.svdTraining}
              />

              <TrainingLog
                title="Training Output"
                log={codeSnippets.svdTrainingLog}
              />

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-serif font-semibold text-blue-800 mb-2">Architectural Choices</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
                  <div>
                    <strong>Embedding Dimension = 50:</strong>
                    <p className="mt-1">Trade-off between expressiveness and overfitting. 50 is standard
                      for datasets of this size (~170K interactions).</p>
                  </div>
                  <div>
                    <strong>Separate Biases:</strong>
                    <p className="mt-1">User bias captures "harsh/generous rater". Item bias captures
                      "generally liked/disliked product". Both are 1D, not embedding.</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Training Configuration</h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Optimizer', value: 'Adam', note: 'adaptive learning rate' },
                      { label: 'Learning Rate', value: '0.005', note: 'with scheduler' },
                      { label: 'Weight Decay', value: '1e-5', note: 'L2 regularization' },
                      { label: 'Batch Size', value: '1024', note: 'GPU efficient' },
                      { label: 'Epochs', value: '20', note: 'early stopping' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between p-2 bg-stone-50 rounded text-sm">
                        <span className="text-stone-500">{item.label}</span>
                        <span className="font-mono text-stone-700">{item.value} <span className="text-stone-400 text-xs">({item.note})</span></span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Learning Curve</h4>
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
                  <p className="text-xs text-stone-500 mt-1">Train/val gap indicates slight overfitting — addressed in hybrid models.</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="font-serif font-bold text-2xl text-purple-700">0.6788</div>
                  <div className="text-xs text-stone-500">Test RMSE</div>
                </div>
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <div className="font-serif font-bold text-2xl text-emerald-700">37.5%</div>
                  <div className="text-xs text-stone-500">Improvement</div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-serif font-bold text-2xl text-blue-700">1.15M</div>
                  <div className="text-xs text-stone-500">Parameters</div>
                </div>
              </div>

              <InsightBox type="discovery">
                <strong>Massive Improvement!</strong> 1.09 → 0.68 RMSE (37.5% reduction). Collaborative filtering
                captures what content cannot: personal preferences. This single model accounts for
                75% of our total improvement.
              </InsightBox>
            </div>
          )}

          {/* ===== HYBRID MODELS ===== */}
          {activeSection === 'hybrid' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">3.4 Two-Stage Hybrid Models</h3>
              <p className="text-stone-600 font-serif mb-4">
                <strong>Idea:</strong> Combine SVD's collaborative signal with content features in a second-stage meta-model.
              </p>

              {/* Pipeline Diagram */}
              <div className="flex flex-wrap items-center justify-center gap-2 my-6 p-4 bg-stone-50 rounded-lg">
                <div className="p-3 bg-purple-100 rounded-lg text-center min-w-[90px]">
                  <div className="font-serif font-bold text-purple-700 text-sm">Stage 1</div>
                  <div className="text-xs text-stone-500">Neural SVD</div>
                </div>
                <div className="text-xl text-stone-400">→</div>
                <div className="p-3 bg-blue-100 rounded-lg text-center min-w-[90px]">
                  <div className="font-serif font-bold text-blue-700 text-sm">Extract</div>
                  <div className="text-xs text-stone-500">Predictions</div>
                </div>
                <div className="text-xl text-stone-400">→</div>
                <div className="p-3 bg-amber-100 rounded-lg text-center min-w-[90px]">
                  <div className="font-serif font-bold text-amber-700 text-sm">Combine</div>
                  <div className="text-xs text-stone-500">+ Features</div>
                </div>
                <div className="text-xl text-stone-400">→</div>
                <div className="p-3 bg-emerald-100 rounded-lg text-center min-w-[90px]">
                  <div className="font-serif font-bold text-emerald-700 text-sm">Stage 2</div>
                  <div className="text-xs text-stone-500">Meta-Model</div>
                </div>
              </div>

              <InsightBox type="critical">
                <strong>Critical Bug We Fixed:</strong> PyTorch DataLoader shuffles data! Using predictions
                from a shuffled loader misaligns them with feature arrays. We wrote custom aligned prediction extraction.
              </InsightBox>

              <CodeSnippet
                title="Bug Fix: Aligned Prediction Extraction"
                cellRef={cellReferences.bugFix}
                code={codeSnippets.alignmentBugFix}
              />

              {/* Linear vs XGBoost */}
              <h4 className="font-serif font-semibold text-stone-700 mt-6 mb-3">Meta-Model Comparison</h4>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h5 className="font-serif font-semibold text-blue-800 mb-2">Linear Hybrid (Ridge)</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-stone-500">Meta-Model</span><span className="font-mono">Linear Regression</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Features</span><span className="font-mono">4 (svd + 3 content)</span></div>
                    <hr className="border-blue-200" />
                    <div className="flex justify-between font-bold"><span>Test RMSE</span><span className="text-blue-700">0.6302</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Improvement</span><span className="text-blue-600">41.9%</span></div>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">+4.4% over SVD alone — content helps!</p>
                </div>

                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <h5 className="font-serif font-semibold text-emerald-800 mb-2">XGBoost Hybrid</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-stone-500">Meta-Model</span><span className="font-mono">Gradient Boosting</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Tuning</span><span className="font-mono">RandomizedSearchCV</span></div>
                    <hr className="border-emerald-200" />
                    <div className="flex justify-between font-bold"><span>Test RMSE</span><span className="text-emerald-700">0.5605</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Improvement</span><span className="text-emerald-600">48.4%</span></div>
                  </div>
                  <p className="text-xs text-emerald-600 mt-2">Non-linear beats linear by 0.07 RMSE!</p>
                </div>
              </div>

              <CodeSnippet
                title="XGBoost Hybrid Training Code"
                cellRef={cellReferences.xgboost}
                code={codeSnippets.xgboostTraining}
              />

              <TrainingLog
                title="Training Output"
                log={codeSnippets.xgboostTrainingLog}
              />

              {/* Feature Importance */}
              <div className="mt-6">
                <h4 className="font-serif font-semibold text-stone-700 mb-3">XGBoost Feature Importance</h4>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={xgbFeatureImportance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis type="number" domain={[0, 1]} stroke="#78716c" fontFamily="serif" />
                    <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={90} fontSize={11} />
                    <Tooltip
                      contentStyle={{ fontFamily: 'serif' }}
                      formatter={(v) => [(v * 100).toFixed(1) + '%', 'Importance']}
                    />
                    <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                      {xgbFeatureImportance.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <InsightBox type="insight">
                <strong>SVD captures 84% of the signal.</strong> Content features contribute only 16% combined.
                XGBoost's advantage over Linear (+0.07 RMSE) comes from modeling non-linear interactions
                between SVD predictions and content features.
              </InsightBox>
            </div>
          )}

          {/* ===== DEEP LEARNING ===== */}
          {activeSection === 'dnn' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">3.5 End-to-End Deep Learning</h3>
              <p className="text-stone-600 font-serif mb-4">
                <strong>Alternative:</strong> Learn embeddings and feature combination jointly in a single network.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* DNN Architecture */}
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Neural Hybrid (Tuned)</h4>
                  <div className="space-y-1.5">
                    {[
                      { layer: 'User Embedding', dim: '50', bg: 'bg-purple-50', color: 'text-purple-700' },
                      { layer: 'Item Embedding', dim: '50', bg: 'bg-blue-50', color: 'text-blue-700' },
                      { layer: 'Side Features', dim: '3', bg: 'bg-emerald-50', color: 'text-emerald-700' },
                      { layer: 'Concat + BatchNorm', dim: '103', bg: 'bg-stone-100', color: 'text-stone-700' },
                      { layer: 'Linear + ReLU + Dropout(0.3)', dim: '64', bg: 'bg-cyan-50', color: 'text-cyan-700' },
                      { layer: 'Linear + ReLU + Dropout(0.3)', dim: '32', bg: 'bg-cyan-50', color: 'text-cyan-700' },
                      { layer: 'Linear + ReLU', dim: '16', bg: 'bg-teal-50', color: 'text-teal-700' },
                      { layer: 'Output', dim: '1', bg: 'bg-amber-50', color: 'text-amber-700' },
                    ].map((l, i) => (
                      <div key={i} className={`p-1.5 ${l.bg} rounded flex justify-between text-xs`}>
                        <span className={`font-serif ${l.color}`}>{l.layer}</span>
                        <span className="font-mono text-stone-500">{l.dim}d</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Neural FM */}
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Neural Factorization Machine</h4>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200 mb-3">
                    <p className="text-xs text-purple-800 mb-1">
                      <strong>Key Idea:</strong> Bi-interaction pooling for explicit feature interactions
                    </p>
                    <div className="font-mono text-center text-sm bg-white rounded p-1">
                      f<sub>BI</sub> = 0.5 × [(Σv)² - Σ(v²)]
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between p-1.5 bg-stone-50 rounded">
                      <span>Embedding Factors</span><span className="font-mono">64</span>
                    </div>
                    <div className="flex justify-between p-1.5 bg-stone-50 rounded">
                      <span>Hidden Layer</span><span className="font-mono">64 → 1</span>
                    </div>
                    <div className="flex justify-between p-1.5 bg-purple-50 rounded font-bold">
                      <span>Test RMSE</span><span className="text-purple-700">0.6771</span>
                    </div>
                  </div>
                </div>
              </div>

              <CodeSnippet
                title="Model Definition: NeuralHybridTuned"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.neuralHybrid}
              />

              <CodeSnippet
                title="DNN Training Code"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.dnnTraining}
              />

              <TrainingLog
                title="DNN Training Output"
                log={codeSnippets.dnnTrainingLog}
              />

              <div className="mt-6">
                <CodeSnippet
                  title="Model Definition: Neural Factorization Machine"
                  cellRef={cellReferences.modelDefinition}
                  code={codeSnippets.neuralFM}
                />
              </div>

              <CodeSnippet
                title="Neural FM Training Code"
                cellRef={cellReferences.modelDefinition}
                code={codeSnippets.nfmTraining}
              />

              <TrainingLog
                title="Neural FM Training Output"
                log={codeSnippets.nfmTrainingLog}
              />

              {/* Learning Curves */}
              <h4 className="font-serif font-semibold text-stone-700 mt-6 mb-3">Training Dynamics</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-3 bg-stone-50 rounded-lg">
                  <h5 className="font-serif font-semibold text-teal-700 mb-2 text-sm">DNN Tuned</h5>
                  <ResponsiveContainer width="100%" height={140}>
                    <LineChart data={learningCurves.dnnTuned}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontSize={9} />
                      <YAxis domain={[0.4, 1.0]} stroke="#78716c" fontSize={9} />
                      <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 10 }} />
                      <Line type="monotone" dataKey="train" stroke="#14b8a6" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Val" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="p-3 bg-stone-50 rounded-lg">
                  <h5 className="font-serif font-semibold text-purple-700 mb-2 text-sm">Neural FM</h5>
                  <ResponsiveContainer width="100%" height={140}>
                    <LineChart data={learningCurves.nfm}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                      <XAxis dataKey="epoch" stroke="#78716c" fontSize={9} />
                      <YAxis domain={[0.4, 2.0]} stroke="#78716c" fontSize={9} />
                      <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 10 }} />
                      <Line type="monotone" dataKey="train" stroke="#a855f7" strokeWidth={2} name="Train" dot={false} />
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} name="Val" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h4 className="font-serif font-semibold text-amber-800 mb-2">Implementation Challenges</h4>
                <ul className="space-y-1 text-sm text-amber-700">
                  <li><strong>Overfitting:</strong> BatchNorm + Dropout(0.3) critical for generalization</li>
                  <li><strong>Hyperparameter Sensitivity:</strong> Learning rate and architecture depth matter more than width</li>
                  <li><strong>Training Time:</strong> ~10 min per model vs &lt;1 sec for baseline</li>
                </ul>
              </div>

              <InsightBox type="insight">
                <strong>Two-stage beats end-to-end:</strong> XGBoost Hybrid (0.56) outperforms DNN (0.59).
                Pre-trained SVD embeddings provide a stronger foundation than joint training.
                However, DNN's different error profile makes it valuable for ensembling.
              </InsightBox>
            </div>
          )}

          {/* ===== ENSEMBLE ===== */}
          {activeSection === 'ensemble' && (
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">3.6 Ensemble: Combining the Best</h3>
              <p className="text-stone-600 font-serif mb-4">
                <strong>Final Step:</strong> Can combining XGBoost and DNN predictions improve over either alone?
              </p>

              {/* Ensemble Diagram */}
              <div className="flex flex-wrap items-center justify-center gap-3 my-6 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg">
                <div className="p-3 bg-white rounded-lg shadow text-center min-w-[120px]">
                  <div className="font-serif font-bold text-emerald-700 text-sm">XGBoost</div>
                  <div className="text-xl font-mono text-emerald-600">0.5605</div>
                </div>
                <div className="text-2xl text-stone-400">+</div>
                <div className="p-3 bg-white rounded-lg shadow text-center min-w-[120px]">
                  <div className="font-serif font-bold text-teal-700 text-sm">DNN</div>
                  <div className="text-xl font-mono text-teal-600">0.5994</div>
                </div>
                <div className="text-2xl text-stone-400">÷2</div>
                <div className="p-3 bg-emerald-600 rounded-lg shadow text-center min-w-[120px]">
                  <div className="font-serif font-bold text-white text-sm">Ensemble</div>
                  <div className="text-xl font-mono text-white">0.5356</div>
                </div>
              </div>

              <CodeSnippet
                title="Ensemble Implementation"
                cellRef={cellReferences.results}
                code={codeSnippets.ensemble}
              />

              <TrainingLog
                title="Ensemble Results"
                log={codeSnippets.ensembleTrainingLog}
              />

              <div className="grid md:grid-cols-2 gap-6 mt-6 mb-6">
                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Why Simple Average Works</h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex gap-2">
                      <span className="text-emerald-600">1.</span>
                      <span><strong>Different error profiles:</strong> XGBoost and DNN make different mistakes, averaging cancels uncorrelated errors.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-600">2.</span>
                      <span><strong>Variance reduction:</strong> Ensemble variance ≤ average of individual variances.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-600">3.</span>
                      <span><strong>No extra training:</strong> Simpler than stacking, less overfitting risk.</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-stone-700 mb-3">Ensemble Gain Analysis</h4>
                  <div className="space-y-2">
                    <div className="p-2 bg-stone-50 rounded">
                      <div className="flex justify-between text-sm">
                        <span>vs. XGBoost alone</span>
                        <span className="text-emerald-600 font-bold">-0.0249 RMSE (4.4%)</span>
                      </div>
                    </div>
                    <div className="p-2 bg-stone-50 rounded">
                      <div className="flex justify-between text-sm">
                        <span>vs. DNN alone</span>
                        <span className="text-emerald-600 font-bold">-0.0638 RMSE (10.6%)</span>
                      </div>
                    </div>
                    <div className="p-2 bg-emerald-50 rounded">
                      <div className="flex justify-between text-sm font-bold">
                        <span>vs. Baseline</span>
                        <span className="text-emerald-700">-0.5501 RMSE (50.7%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Leaderboard */}
              <h4 className="font-serif font-semibold text-stone-700 mb-3">Final Model Leaderboard</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-stone-100">
                      <th className="p-2 text-left font-serif">#</th>
                      <th className="p-2 text-left font-serif">Model</th>
                      <th className="p-2 text-right font-serif">Test RMSE</th>
                      <th className="p-2 text-right font-serif">vs Baseline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelResults.slice(0, 8).map((m, i) => (
                      <tr key={i} className={i === 0 ? 'bg-emerald-50' : i % 2 === 0 ? 'bg-stone-50' : ''}>
                        <td className="p-2 font-mono">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                        <td className="p-2 font-serif flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ background: m.color }}></span>
                          {m.name}
                        </td>
                        <td className="p-2 text-right font-mono">{m.rmse.toFixed(4)}</td>
                        <td className="p-2 text-right text-emerald-600 font-bold">{m.improvement.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <InsightBox type="discovery">
                <strong>50.7% improvement over baseline!</strong> From 1.09 (content-only) to 0.54 (ensemble).
                The journey demonstrates: collaborative filtering is the foundation, content features add refinement,
                and model diversity through ensembling provides the final boost.
              </InsightBox>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModelsSection;
