import React from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { ChapterMarker, StatCard, InsightBox, CodeSnippet } from '../components';
import {
  datasetStats, ratingDistribution, yearlyTrends,
  codeSnippets, cellReferences, userBehaviorStats, productStats, reviewCountBins
} from '../data';

const DataSection = () => (
  <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f5f5f4 0%, #ecfdf5 50%, #f5f5f4 100%)' }}>
    <div className="max-w-5xl mx-auto">
      <ChapterMarker number="2" title="The Data Story" />

      <div className="prose prose-stone max-w-none font-serif text-lg mb-8">
        <p className="text-stone-700">
          Our journey begins with the <strong>Amazon Fine Food Reviews</strong> dataset,
          a rich collection of over half a million reviews spanning more than a decade
          of culinary opinions, preferences, and experiences.
        </p>
      </div>

      {/* Dataset Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Reviews" value={datasetStats.totalReviews} />
        <StatCard label="Unique Users" value={datasetStats.uniqueUsers} />
        <StatCard label="Unique Products" value={datasetStats.uniqueItems} />
        <StatCard label="Matrix Sparsity" value={datasetStats.sparsity} suffix="%" />
      </div>

      <InsightBox type="warning">
        99.8% sparsity means only 0.2% of user-item pairs have ratings.
        This is why we need collaborative filtering — to predict the missing 99.8%!
      </InsightBox>

      {/* 5-Core Filtering */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">The 5-Core Filter</h3>
        <p className="text-stone-600 mb-4 font-serif">
          To ensure robust collaborative filtering, we iteratively remove users and items
          with fewer than 5 interactions until convergence.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 my-6">
          <div className="text-center p-4 bg-stone-100 rounded-lg">
            <div className="text-2xl font-serif font-bold text-stone-500">568,454</div>
            <div className="text-xs text-stone-400">Raw Reviews</div>
          </div>
          <div className="text-2xl text-stone-400">→</div>
          <div className="text-center p-4 bg-emerald-100 rounded-lg border-2 border-emerald-300">
            <div className="text-sm text-emerald-600 mb-1">5-Core Filter</div>
            <div className="text-xs text-stone-500">3-4 iterations</div>
          </div>
          <div className="text-2xl text-stone-400">→</div>
          <div className="text-center p-4 bg-emerald-50 rounded-lg border-2 border-emerald-500">
            <div className="text-2xl font-serif font-bold text-emerald-700">174,190</div>
            <div className="text-xs text-emerald-600">Clean Reviews (30%)</div>
          </div>
        </div>

        <CodeSnippet
          title="5-Core Filtering Algorithm"
          cellRef={cellReferences.dataDownload}
          code={codeSnippets.fiveCoreFilter}
        />
      </div>

      {/* Rating Distribution & Temporal Drift */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
          <h4 className="font-serif font-bold text-stone-800 mb-4">⚠️ The 5-Star Problem</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ratingDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis dataKey="label" stroke="#78716c" fontFamily="serif" />
              <YAxis stroke="#78716c" fontFamily="serif" />
              <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9', border: '1px solid #d6d3d1' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {ratingDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="text-sm text-stone-500 mt-3 font-serif">
            <strong>64.8%</strong> of reviews are 5-star — severe class imbalance
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
          <h4 className="font-serif font-bold text-stone-800 mb-4">📉 Temporal Drift</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={yearlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis dataKey="year" stroke="#78716c" fontFamily="serif" />
              <YAxis domain={[4.0, 4.4]} stroke="#78716c" fontFamily="serif" />
              <Tooltip contentStyle={{ fontFamily: 'serif', background: '#fafaf9', border: '1px solid #d6d3d1' }} />
              <Line type="monotone" dataKey="avgRating" stroke="#16a34a" strokeWidth={3} dot={{ fill: '#16a34a' }} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-sm text-stone-500 mt-3 font-serif">
            Average rating <strong>decreases over time</strong> — users become more critical
          </p>
        </div>
      </div>

      {/* User & Product Behavior */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">👥 User & Product Behavior</h3>
        <p className="text-stone-600 mb-6 font-serif">
          Understanding review activity patterns helps explain model performance.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* User Stats */}
          <div>
            <h4 className="font-serif font-semibold text-blue-700 mb-3">User Activity</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-stone-600 font-serif">Avg Reviews/User</span>
                <span className="font-mono font-bold text-blue-700">{userBehaviorStats.avgReviewsPerUser}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-stone-600 font-serif">Median Reviews/User</span>
                <span className="font-mono font-bold text-blue-700">{userBehaviorStats.medianReviewsPerUser}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-stone-600 font-serif">Power Users (20+)</span>
                <span className="font-mono font-bold text-blue-700">{userBehaviorStats.powerUsers20Plus.toLocaleString()} ({userBehaviorStats.powerUsersPct}%)</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={150} className="mt-4">
              <BarChart data={reviewCountBins.users}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="range" stroke="#78716c" fontSize={10} />
                <YAxis stroke="#78716c" fontSize={10} />
                <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-stone-500 text-center mt-1">User review count distribution</p>
          </div>

          {/* Product Stats */}
          <div>
            <h4 className="font-serif font-semibold text-emerald-700 mb-3">Product Coverage</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <span className="text-stone-600 font-serif">Avg Reviews/Product</span>
                <span className="font-mono font-bold text-emerald-700">{productStats.avgReviewsPerProduct}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <span className="text-stone-600 font-serif">Median Reviews/Product</span>
                <span className="font-mono font-bold text-emerald-700">{productStats.medianReviewsPerProduct}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <span className="text-stone-600 font-serif">Total Products</span>
                <span className="font-mono font-bold text-emerald-700">{productStats.totalItems.toLocaleString()}</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={150} className="mt-4">
              <BarChart data={reviewCountBins.items}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="range" stroke="#78716c" fontSize={10} />
                <YAxis stroke="#78716c" fontSize={10} />
                <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                <Bar dataKey="count" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-stone-500 text-center mt-1">Product review count distribution</p>
          </div>
        </div>

        <InsightBox type="insight">
          <strong>Long-tail distribution:</strong> Most users write few reviews, but a small group of
          "power users" provide disproportionate signal — great for collaborative filtering!
        </InsightBox>
      </div>
    </div>
  </div>
);

export default DataSection;
