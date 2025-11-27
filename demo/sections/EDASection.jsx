import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { ChapterMarker, InsightBox, CodeSnippet, WordCloud } from '../components';
import {
  featureCorrelations, textLengthByRating, wordCloudData,
  sentimentByRating, codeSnippets, cellReferences
} from '../data';

const EDASection = () => (
  <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f5f5f4 0%, #fafaf9 100%)' }}>
    <div className="max-w-5xl mx-auto">
      <ChapterMarker number="3" title="Discoveries in the Data" />

      <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
        <p className="text-stone-700">
          Before building models, we must understand our data. Through careful exploration,
          we uncovered fascinating patterns in how people write and rate their reviews.
        </p>
      </div>

      {/* The Rant Effect */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">📝 The "Rant Effect"</h3>
        <p className="text-stone-600 font-serif mb-4">
          Unhappy customers don't just rate lower — they write <em>longer</em>.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={textLengthByRating} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis type="number" stroke="#78716c" fontFamily="serif" />
              <YAxis dataKey="rating" type="category" stroke="#78716c" fontFamily="serif" width={40} />
              <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9', border: '1px solid #d6d3d1' }} />
              <Bar dataKey="avgLength" fill="#16a34a" radius={[0, 4, 4, 0]} name="Avg Characters" />
            </BarChart>
          </ResponsiveContainer>

          <div className="flex flex-col justify-center">
            <div className="text-center p-4 bg-red-50 rounded-lg mb-3">
              <div className="text-3xl font-serif font-bold text-red-700">529</div>
              <div className="text-sm text-red-600">Avg chars in 1★ reviews</div>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="text-3xl font-serif font-bold text-emerald-700">444</div>
              <div className="text-sm text-emerald-600">Avg chars in 5★ reviews</div>
            </div>
            <p className="text-center text-stone-500 mt-3 font-serif text-sm">
              1★ reviews are <strong>1.2× longer</strong>!
            </p>
          </div>
        </div>
      </div>

      {/* Sentiment by Rating */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">💭 Sentiment Spectrum</h3>
        <p className="text-stone-600 font-serif mb-4">
          VADER compound sentiment scores show a clear progression from negative to positive.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sentimentByRating}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis dataKey="rating" stroke="#78716c" fontFamily="serif" />
              <YAxis domain={[-0.5, 1]} stroke="#78716c" fontFamily="serif" />
              <Tooltip
                contentStyle={{ fontFamily: 'serif', background: '#fafaf9', border: '1px solid #d6d3d1' }}
                formatter={(v) => [v.toFixed(2), 'Avg Sentiment']}
              />
              <Bar dataKey="avgSentiment" radius={[4, 4, 0, 0]}>
                {sentimentByRating.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="flex flex-col justify-center space-y-2">
            {sentimentByRating.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="font-serif text-stone-600 w-10">{item.rating}</span>
                <div className="flex-1 h-6 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${((item.avgSentiment + 0.5) / 1.5) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <span className="font-mono text-sm text-stone-500 w-14">
                  {item.avgSentiment > 0 ? '+' : ''}{item.avgSentiment.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Word Clouds */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
          <h4 className="font-serif font-bold text-red-700 mb-2 flex items-center gap-2">
            <span className="text-2xl">😡</span> Language of 1-Star
          </h4>
          <WordCloud words={wordCloudData.oneStar} colorClass="bg-red-100 text-red-700" />
        </div>
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
          <h4 className="font-serif font-bold text-emerald-700 mb-2 flex items-center gap-2">
            <span className="text-2xl">😍</span> Language of 5-Star
          </h4>
          <WordCloud words={wordCloudData.fiveStar} colorClass="bg-emerald-100 text-emerald-700" />
        </div>
      </div>

      {/* Feature Correlations */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">🎯 Feature Correlations with Rating</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={featureCorrelations} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis type="number" domain={[-0.2, 0.5]} stroke="#78716c" fontFamily="serif" />
            <YAxis dataKey="name" type="category" stroke="#78716c" fontFamily="serif" width={110} />
            <Tooltip
              contentStyle={{ fontFamily: 'serif', background: '#fafaf9' }}
              formatter={(v) => [v.toFixed(4), 'Correlation']}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {featureCorrelations.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <InsightBox type="discovery">
          <strong>Sentiment</strong> (r = +0.4474) is by far our strongest predictor!
          This VADER-derived feature will be crucial for our hybrid models.
        </InsightBox>

        <CodeSnippet
          title="VADER Sentiment Extraction"
          cellRef={cellReferences.featureEngineering}
          code={codeSnippets.vaderSentiment}
        />
      </div>
    </div>
  </div>
);

export default EDASection;
