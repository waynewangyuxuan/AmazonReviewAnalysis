import React from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { ChapterMarker, StatCard, InsightBox, CodeSnippet, Dropdown, WordCloud } from '../components';
import {
  datasetStats, ratingDistribution, yearlyTrends,
  codeSnippets, cellReferences, userBehaviorStats, productStats, reviewCountBins,
  textLengthByRating, featureCorrelations, userExperienceVsRating, sentimentByRating,
  wordCloudData
} from '../data';

const DataSection = () => (
  <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f5f5f4 0%, #ecfdf5 50%, #f5f5f4 100%)' }}>
    <div className="max-w-5xl mx-auto">
      <ChapterMarker number="2" title="Data Analysis" />

      {/* 2.1 Dataset Context */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">2.1 Dataset Context</h3>

        <div className="prose prose-stone max-w-none font-serif text-base mb-6">
          <p className="text-stone-700">
            The <strong>Amazon Fine Food Reviews</strong> dataset contains reviews of fine foods from Amazon,
            spanning <strong>October 1999 to October 2012</strong>. Originally compiled for research on
            modeling the evolution of user expertise through online reviews (McAuley & Leskovec, WWW 2013).
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="text-center p-3 bg-stone-50 rounded-lg">
            <div className="text-2xl font-serif font-bold text-stone-700">568,454</div>
            <div className="text-xs text-stone-500">Original Reviews</div>
          </div>
          <div className="text-center p-3 bg-stone-50 rounded-lg">
            <div className="text-2xl font-serif font-bold text-stone-700">256,059</div>
            <div className="text-xs text-stone-500">Unique Users</div>
          </div>
          <div className="text-center p-3 bg-stone-50 rounded-lg">
            <div className="text-2xl font-serif font-bold text-stone-700">74,258</div>
            <div className="text-xs text-stone-500">Unique Products</div>
          </div>
          <div className="text-center p-3 bg-stone-50 rounded-lg">
            <div className="text-2xl font-serif font-bold text-stone-700">13+ yrs</div>
            <div className="text-xs text-stone-500">Time Span</div>
          </div>
        </div>

        <Dropdown title="Dataset Fields (Click to expand)">
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between p-2 bg-stone-50 rounded">
                <span className="font-mono text-stone-600">ProductId</span>
                <span className="text-stone-500">Amazon ASIN</span>
              </div>
              <div className="flex justify-between p-2 bg-stone-50 rounded">
                <span className="font-mono text-stone-600">UserId</span>
                <span className="text-stone-500">Unique reviewer ID</span>
              </div>
              <div className="flex justify-between p-2 bg-stone-50 rounded">
                <span className="font-mono text-stone-600">Score</span>
                <span className="text-stone-500">Rating 1-5 stars</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between p-2 bg-stone-50 rounded">
                <span className="font-mono text-stone-600">Text</span>
                <span className="text-stone-500">Review body</span>
              </div>
              <div className="flex justify-between p-2 bg-stone-50 rounded">
                <span className="font-mono text-stone-600">Summary</span>
                <span className="text-stone-500">Review headline</span>
              </div>
              <div className="flex justify-between p-2 bg-stone-50 rounded">
                <span className="font-mono text-stone-600">Time</span>
                <span className="text-stone-500">Unix timestamp</span>
              </div>
            </div>
          </div>
        </Dropdown>
      </div>

      {/* 2.2 Data Pre-processing */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">2.2 Data Pre-processing</h3>

        <p className="text-stone-600 mb-4 font-serif">
          For robust collaborative filtering, we apply <strong>5-core filtering</strong>: iteratively
          removing users and items with fewer than 5 interactions until convergence.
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
            <div className="text-2xl font-serif font-bold text-emerald-700">{datasetStats.totalReviews.toLocaleString()}</div>
            <div className="text-xs text-emerald-600">Clean Reviews ({datasetStats.retentionRate}%)</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard label="Final Reviews" value={datasetStats.totalReviews} />
          <StatCard label="Unique Users" value={datasetStats.uniqueUsers} />
          <StatCard label="Unique Products" value={datasetStats.uniqueItems} />
          <StatCard label="Matrix Sparsity" value={datasetStats.sparsity} suffix="%" />
        </div>

        <InsightBox type="warning">
          <strong>99.8% sparsity</strong> means only 0.2% of user-item pairs have ratings.
          This extreme sparsity is why we need collaborative filtering — to predict the missing 99.8%!
        </InsightBox>

        <CodeSnippet
          title="5-Core Filtering Algorithm"
          cellRef={cellReferences.dataDownload}
          code={codeSnippets.fiveCoreFilter}
        />
      </div>

      {/* 2.3 Exploratory Data Analysis */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">2.3 Exploratory Data Analysis</h3>

        {/* Rating Distribution & Temporal Drift */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="p-4 bg-stone-50 rounded-lg">
            <h4 className="font-serif font-semibold text-stone-800 mb-3">Rating Distribution</h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ratingDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="label" stroke="#78716c" fontSize={12} />
                <YAxis stroke="#78716c" fontSize={10} />
                <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {ratingDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-stone-500 mt-2 text-center">
              <strong>64.8%</strong> are 5-star — severe class imbalance
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg">
            <h4 className="font-serif font-semibold text-stone-800 mb-3">Temporal Rating Drift</h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={yearlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="year" stroke="#78716c" fontSize={10} />
                <YAxis domain={[4.0, 4.4]} stroke="#78716c" fontSize={10} />
                <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} />
                <Line type="monotone" dataKey="avgRating" stroke="#16a34a" strokeWidth={2} dot={{ fill: '#16a34a', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-xs text-stone-500 mt-2 text-center">
              Average rating <strong>decreases over time</strong> — users become more critical
            </p>
          </div>
        </div>

        {/* User Experience Effect */}
        <div className="mb-8">
          <h4 className="font-serif font-semibold text-stone-800 mb-3">User Experience Effect</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={userExperienceVsRating}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="experience" stroke="#78716c" fontSize={10} />
                <YAxis domain={[3.9, 4.3]} stroke="#78716c" fontSize={10} />
                <Tooltip
                  contentStyle={{ fontFamily: 'serif', fontSize: 12 }}
                  formatter={(v, name, props) => [v.toFixed(2), `Avg Rating (n=${props.payload.count.toLocaleString()})`]}
                />
                <Bar dataKey="avgRating" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex flex-col justify-center space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-sm text-stone-600">First-time reviewers</div>
                <div className="text-xl font-serif font-bold text-blue-700">4.23 avg rating</div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-sm text-stone-600">Power users (50+ reviews)</div>
                <div className="text-xl font-serif font-bold text-orange-700">4.00 avg rating</div>
              </div>
              <p className="text-xs text-stone-500">
                Experienced users are <strong>more critical</strong> — a 0.23 star difference
              </p>
            </div>
          </div>
        </div>

        {/* User & Product Behavior */}
        <div className="mb-8">
          <h4 className="font-serif font-semibold text-stone-800 mb-3">User & Product Activity Distributions</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-stone-600">Avg reviews/user: <strong>{userBehaviorStats.avgReviewsPerUser}</strong></span>
                <span className="text-stone-600">Power users (20+): <strong>{userBehaviorStats.powerUsersPct}%</strong></span>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={reviewCountBins.users}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis dataKey="range" stroke="#78716c" fontSize={9} />
                  <YAxis stroke="#78716c" fontSize={9} />
                  <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 11 }} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-stone-500 text-center">User review count distribution</p>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-stone-600">Avg reviews/product: <strong>{productStats.avgReviewsPerProduct}</strong></span>
                <span className="text-stone-600">Products: <strong>{productStats.totalItems.toLocaleString()}</strong></span>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={reviewCountBins.items}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis dataKey="range" stroke="#78716c" fontSize={9} />
                  <YAxis stroke="#78716c" fontSize={9} />
                  <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 11 }} />
                  <Bar dataKey="count" fill="#16a34a" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-stone-500 text-center">Product review count distribution</p>
            </div>
          </div>
          <InsightBox type="insight">
            <strong>Long-tail distribution:</strong> Most users write few reviews, but power users
            provide disproportionate signal — ideal for collaborative filtering!
          </InsightBox>
        </div>
      </div>

      {/* 2.4 Text & Sentiment Analysis */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">2.4 Text & Sentiment Analysis</h3>

        {/* The Rant Effect */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <h4 className="font-serif font-semibold text-stone-800 mb-2">The "Rant Effect"</h4>
            <p className="text-sm text-stone-600 mb-3">Unhappy customers write <em>longer</em> reviews.</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={textLengthByRating} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis type="number" stroke="#78716c" fontSize={10} />
                <YAxis dataKey="rating" type="category" stroke="#78716c" fontSize={11} width={35} />
                <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} formatter={(v) => [`${v} chars`, 'Avg Length']} />
                <Bar dataKey="avgLength" fill="#16a34a" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col justify-center space-y-3">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-3xl font-serif font-bold text-red-700">529</div>
              <div className="text-sm text-red-600">Avg chars in 1★ reviews</div>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="text-3xl font-serif font-bold text-emerald-700">444</div>
              <div className="text-sm text-emerald-600">Avg chars in 5★ reviews</div>
            </div>
            <p className="text-center text-stone-500 text-sm">
              1★ reviews are <strong>1.2× longer</strong> than 5★!
            </p>
          </div>
        </div>

        {/* Sentiment Spectrum */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <h4 className="font-serif font-semibold text-stone-800 mb-2">Sentiment Spectrum (VADER)</h4>
            <p className="text-sm text-stone-600 mb-3">Compound sentiment scores by rating level.</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={sentimentByRating}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="rating" stroke="#78716c" fontSize={11} />
                <YAxis domain={[-0.5, 1]} stroke="#78716c" fontSize={10} />
                <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} formatter={(v) => [v.toFixed(2), 'Avg Sentiment']} />
                <Bar dataKey="avgSentiment" radius={[4, 4, 0, 0]}>
                  {sentimentByRating.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col justify-center space-y-2">
            {sentimentByRating.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="font-serif text-stone-600 w-10">{item.rating}</span>
                <div className="flex-1 h-5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${((item.avgSentiment + 0.5) / 1.5) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <span className="font-mono text-xs text-stone-500 w-12">
                  {item.avgSentiment > 0 ? '+' : ''}{item.avgSentiment.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Word Clouds */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="p-4 bg-red-50 rounded-lg">
            <h4 className="font-serif font-semibold text-red-700 mb-2">Top Words in 1★ Reviews</h4>
            <WordCloud words={wordCloudData.oneStar} colorClass="bg-red-100 text-red-700" />
          </div>
          <div className="p-4 bg-emerald-50 rounded-lg">
            <h4 className="font-serif font-semibold text-emerald-700 mb-2">Top Words in 5★ Reviews</h4>
            <WordCloud words={wordCloudData.fiveStar} colorClass="bg-emerald-100 text-emerald-700" />
          </div>
        </div>

        <CodeSnippet
          title="VADER Sentiment Extraction"
          cellRef={cellReferences.featureEngineering}
          code={codeSnippets.vaderSentiment}
        />
      </div>

      {/* 2.5 Feature Engineering Summary */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm my-8">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">2.5 Feature Correlations with Rating</h3>

        <p className="text-stone-600 mb-4 font-serif text-sm">
          We engineer content-based features from review text to complement collaborative filtering signals.
        </p>

        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={featureCorrelations} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis type="number" domain={[-0.2, 0.5]} stroke="#78716c" fontSize={10} />
            <YAxis dataKey="name" type="category" stroke="#78716c" fontSize={11} width={100} />
            <Tooltip contentStyle={{ fontFamily: 'serif', fontSize: 12 }} formatter={(v) => [v.toFixed(4), 'Pearson r']} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {featureCorrelations.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <InsightBox type="discovery">
          <strong>Sentiment (r = +0.4474)</strong> is our strongest content predictor — far exceeding
          text length (r = -0.12) and user experience (r = -0.02). This VADER-derived feature will be
          crucial for our hybrid models.
        </InsightBox>

        <div className="mt-6 p-4 bg-stone-50 rounded-lg">
          <h4 className="font-serif font-semibold text-stone-700 mb-3">Key Takeaways for Modeling</h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 mt-1">✓</span>
              <span><strong>Class imbalance:</strong> 65% are 5★ — models may overpredict high ratings</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 mt-1">✓</span>
              <span><strong>Temporal drift:</strong> Ratings decline over time — time features may help</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 mt-1">✓</span>
              <span><strong>Sentiment signal:</strong> Strong correlation (0.45) makes it essential for hybrid models</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 mt-1">✓</span>
              <span><strong>Power-law distributions:</strong> Long-tail user/item activity favors collaborative filtering</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default DataSection;
