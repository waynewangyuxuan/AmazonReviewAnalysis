import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ChapterMarker, InsightBox } from '../components';
import { modelResults, errorByRating } from '../data';

const ResultsSection = () => {
  const sortedResults = [...modelResults].sort((a, b) => a.rmse - b.rmse);
  const bestModel = sortedResults[0];

  // Transform errorByRating for chart compatibility
  const errorChartData = errorByRating.map(d => ({
    rating: d.rating,
    XGBoost: d.xgbMean,
    DNN: d.dnnMean,
    SVD: d.svdMean,
    count: d.count,
  }));

  return (
    <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f5f5f4 0%, #ecfdf5 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <ChapterMarker number="5" title="The Results" />

        <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
          <p className="text-stone-700">
            After extensive experimentation, our <strong>Ensemble model</strong> (XGBoost + Tuned DNN)
            achieves the best performance with a test RMSE of <strong className="text-emerald-700">{bestModel.rmse.toFixed(4)}</strong>.
          </p>
        </div>

        {/* Winner Card */}
        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-2xl p-8 border-2 border-emerald-300 shadow-lg mb-8 text-center">
          <div className="text-5xl mb-4">🏆</div>
          <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2">Best Model: {bestModel.name}</h3>
          <p className="text-stone-600 font-serif mb-6">{bestModel.type}</p>
          <div className="flex justify-center gap-12">
            <div>
              <div className="text-4xl font-serif font-bold text-emerald-700">{bestModel.rmse.toFixed(4)}</div>
              <div className="text-sm text-stone-500">Test RMSE</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-emerald-700">{bestModel.improvement.toFixed(1)}%</div>
              <div className="text-sm text-stone-500">Improvement</div>
            </div>
          </div>
        </div>

        {/* Error by Rating & Leaderboard */}
        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-bold text-stone-800 mb-4">Mean Absolute Error by Star Rating</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={errorChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="rating" stroke="#78716c" fontFamily="serif" />
                <YAxis stroke="#78716c" fontFamily="serif" />
                <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }} />
                <Legend />
                <Bar dataKey="XGBoost" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="DNN" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="SVD" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-stone-500 mt-3 font-serif">
              1★ reviews are hardest to predict (minority class)
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
            <h4 className="font-serif font-bold text-stone-800 mb-4">Complete Leaderboard</h4>
            <div className="space-y-2">
              {sortedResults.map((m, i) => (
                <div key={i} className="flex items-center gap-3 p-2 bg-stone-50 rounded">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                    ${i === 0 ? 'bg-yellow-400 text-white' :
                      i === 1 ? 'bg-gray-300 text-white' :
                      i === 2 ? 'bg-amber-600 text-white' :
                      'bg-stone-200 text-stone-500'}`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 font-serif text-sm text-stone-700">{m.name}</div>
                  <div className="font-mono text-sm text-stone-500">{m.rmse.toFixed(4)}</div>
                  <div className="text-xs text-emerald-600 font-medium">↑{m.improvement.toFixed(1)}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <InsightBox type="discovery">
          <strong>Key Finding:</strong> The two-stage XGBoost hybrid outperforms the end-to-end neural approach!
          Simpler architecture, better regularization, easier to interpret.
        </InsightBox>
      </div>
    </div>
  );
};

export default ResultsSection;
