import React from 'react';
import { ChapterMarker, CodeSnippet, InsightBox, Dropdown } from '../components';
import { codeSnippets, cellReferences } from '../data';

const ProblemSection = () => (
  <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #fafaf9 0%, #f5f5f4 100%)' }}>
    <div className="max-w-4xl mx-auto">
      <ChapterMarker number="1" title="The Challenge" />

      <div className="prose prose-stone max-w-none font-serif text-lg leading-relaxed">
        <p className="text-xl text-stone-700 mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-emerald-700 first-letter:float-left first-letter:mr-3">
          In the vast ecosystem of e-commerce, every product tells a story through its reviews.
          But can we predict how a customer will rate a product before they even write their review?
          This is the fundamental challenge of <strong>rating prediction</strong> in recommendation systems.
        </p>

        {/* Section 1.1: The Predictive Task */}
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
          <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">1.1 The Predictive Task</h3>
          <p className="text-stone-600 mb-4">
            Given a user-item pair, predict the rating the user would assign to that item on a scale of 1 to 5 stars.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-emerald-50 rounded-lg">
              <div className="text-3xl mb-2">👤</div>
              <div className="font-medium text-stone-800">User ID</div>
              <div className="text-sm text-stone-500">Who is rating?</div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-2">📦</div>
              <div className="font-medium text-stone-800">Product ID</div>
              <div className="text-sm text-stone-500">What are they rating?</div>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg">
              <div className="text-3xl mb-2">⭐</div>
              <div className="font-medium text-stone-800">Predicted Rating</div>
              <div className="text-sm text-stone-500">1.0 to 5.0 stars</div>
            </div>
          </div>
          <p className="text-stone-600 mt-4">
            We frame this as a <strong>regression problem</strong>: given a (user, item) pair with optional
            side information like review text, predict the rating on a continuous scale.
          </p>
        </div>

        {/* Section 1.2: Evaluation Metric */}
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
          <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">1.2 Evaluation Metric</h3>
          <p className="text-stone-600 mb-4">
            We evaluate our models using <strong>Root Mean Square Error (RMSE)</strong> on a held-out test set
            comprising 15% of the data (26,129 reviews).
          </p>

          <Dropdown title="What is RMSE? (Click to expand)">
            <div className="space-y-4">
              {/* Formula */}
              <div>
                <h4 className="font-semibold text-stone-800 mb-2">The Formula</h4>
                <div className="bg-stone-800 text-green-400 font-mono p-4 rounded-lg text-center text-lg">
                  RMSE = √( (1/n) × Σ(y<sub>actual</sub> - y<sub>predicted</sub>)² )
                </div>
                <p className="text-sm text-stone-500 mt-2">
                  Where n = number of predictions, y<sub>actual</sub> = true rating, y<sub>predicted</sub> = model prediction
                </p>
              </div>

              {/* What it means */}
              <div>
                <h4 className="font-semibold text-stone-800 mb-2">What It Means</h4>
                <ul className="list-disc pl-5 text-stone-600 space-y-1">
                  <li><strong>Interpretable units:</strong> RMSE is in the same units as ratings (stars), so RMSE = 0.54 means predictions are off by about half a star on average</li>
                  <li><strong>Penalizes large errors:</strong> Squaring the errors means being off by 2 stars is weighted 4× more than being off by 1 star</li>
                  <li><strong>Lower is better:</strong> Perfect predictions would give RMSE = 0</li>
                </ul>
              </div>

              {/* Why not other metrics */}
              <div>
                <h4 className="font-semibold text-stone-800 mb-2">Why RMSE Over Other Metrics?</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-stone-100">
                        <th className="border border-stone-200 px-3 py-2 text-left">Metric</th>
                        <th className="border border-stone-200 px-3 py-2 text-left">Limitation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-stone-200 px-3 py-2 font-medium">MAE (Mean Absolute Error)</td>
                        <td className="border border-stone-200 px-3 py-2">Treats all errors equally; doesn't penalize catastrophic mispredictions</td>
                      </tr>
                      <tr>
                        <td className="border border-stone-200 px-3 py-2 font-medium">Accuracy</td>
                        <td className="border border-stone-200 px-3 py-2">Requires discretizing predictions; loses nuance in continuous ratings</td>
                      </tr>
                      <tr>
                        <td className="border border-stone-200 px-3 py-2 font-medium">R² Score</td>
                        <td className="border border-stone-200 px-3 py-2">Scale-invariant; harder to interpret in terms of "star rating error"</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <InsightBox type="insight">
                  RMSE was the official metric for the Netflix Prize ($1M competition), establishing it as the industry standard for rating prediction tasks.
                </InsightBox>
              </div>
            </div>
          </Dropdown>

          <CodeSnippet
            title="Evaluation Implementation"
            cellRef={cellReferences.evaluation}
            code={codeSnippets.rmseMetric}
          />
        </div>

        {/* Section 1.3: Baselines for Comparison */}
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
          <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">1.3 Baselines for Comparison</h3>
          <p className="text-stone-600 mb-4">
            To assess our model's performance, we compare against progressively stronger baselines:
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg">
              <div className="w-8 h-8 bg-stone-300 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">1</div>
              <div>
                <div className="font-semibold text-stone-800">Global Mean Baseline</div>
                <div className="text-sm text-stone-600">Predict the average rating for all items (~4.18 stars). The simplest possible baseline.</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg">
              <div className="w-8 h-8 bg-stone-400 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">2</div>
              <div>
                <div className="font-semibold text-stone-800">Content-Only Baseline (RMSE: 1.086)</div>
                <div className="text-sm text-stone-600">Linear regression using only content features: sentiment score, review length, and user activity. No collaborative filtering.</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">3</div>
              <div>
                <div className="font-semibold text-stone-800">Neural SVD (Matrix Factorization) (RMSE: 0.679)</div>
                <div className="text-sm text-stone-600">Learns latent user/item embeddings through collaborative filtering. Strong baseline that captures user preferences.</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-emerald-100 rounded-lg border border-emerald-200">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">4</div>
              <div>
                <div className="font-semibold text-emerald-800">Our Best Model: XGB + DNN Ensemble (RMSE: 0.541)</div>
                <div className="text-sm text-emerald-700">Combines collaborative filtering with content features. <strong>50.2% improvement</strong> over content-only baseline.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1.4: Validity Assessment */}
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
          <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">1.4 Assessing Prediction Validity</h3>
          <p className="text-stone-600 mb-4">
            Beyond aggregate RMSE, we validate our model's predictions through multiple lenses:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 border border-stone-200 rounded-lg">
              <div className="font-semibold text-stone-800 mb-2">Train/Val/Test Split</div>
              <div className="text-sm text-stone-600">
                70% train / 15% validation / 15% test split ensures we evaluate on truly unseen data.
                Validation set used for hyperparameter tuning and early stopping.
              </div>
            </div>

            <div className="p-4 border border-stone-200 rounded-lg">
              <div className="font-semibold text-stone-800 mb-2">Error Distribution by Rating</div>
              <div className="text-sm text-stone-600">
                We analyze prediction errors across different rating levels to ensure the model
                doesn't systematically over/under-predict for certain ratings.
              </div>
            </div>

            <div className="p-4 border border-stone-200 rounded-lg">
              <div className="font-semibold text-stone-800 mb-2">Predicted vs. Actual Scatter</div>
              <div className="text-sm text-stone-600">
                Visual inspection of prediction alignment. Points along the diagonal indicate
                accurate predictions; spread indicates uncertainty.
              </div>
            </div>

            <div className="p-4 border border-stone-200 rounded-lg">
              <div className="font-semibold text-stone-800 mb-2">Residual Analysis</div>
              <div className="text-sm text-stone-600">
                Check that residuals (errors) are roughly normally distributed and don't show
                systematic patterns that would indicate model bias.
              </div>
            </div>
          </div>

          <InsightBox type="discovery">
            Our models perform best on mid-range ratings (3-4 stars) and show slightly higher error
            on extreme ratings (1 and 5 stars), which is expected given the class imbalance in the data.
          </InsightBox>
        </div>
      </div>
    </div>
  </div>
);

export default ProblemSection;
