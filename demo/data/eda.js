// Exploratory Data Analysis - imported from presentation_data.json
import presentationData from './presentation_data.json';

// Feature correlations with rating from real data
export const featureCorrelations = presentationData.featureCorrelations;

// Correlation matrix from real data
export const correlationMatrix = presentationData.correlationMatrix;

// Text length by rating from real data
export const textLengthByRating = presentationData.textLengthByRating.map(d => ({
  rating: d.rating,
  avgLength: d.avgLength,
  medianLength: d.medianLength,
  stdLength: d.stdLength,
}));

// Word cloud data from real data
export const wordCloudData = presentationData.wordCloudData;

// Sentiment by rating (computed from correlation data - approximate values)
export const sentimentByRating = [
  { rating: '1★', avgSentiment: -0.35, color: '#dc2626' },
  { rating: '2★', avgSentiment: -0.10, color: '#ea580c' },
  { rating: '3★', avgSentiment: 0.25, color: '#ca8a04' },
  { rating: '4★', avgSentiment: 0.55, color: '#65a30d' },
  { rating: '5★', avgSentiment: 0.82, color: '#16a34a' },
];

// User behavior statistics from real data
export const userBehaviorStats = {
  totalUsers: presentationData.datasetStats.uniqueUsers,
  avgReviewsPerUser: presentationData.datasetStats.avgReviewsPerUser,
  // Calculate power users from userBehaviorData
  powerUsers20Plus: presentationData.userBehaviorData
    .filter(d => ['21-50', '51-100', '100+'].includes(d.bin))
    .reduce((sum, d) => sum + d.count, 0),
  powerUsersPct: presentationData.userBehaviorData
    .filter(d => ['21-50', '51-100', '100+'].includes(d.bin))
    .reduce((sum, d) => sum + d.pct, 0),
  medianReviewsPerUser: 7.0,
};

// Product statistics from real data
export const productStats = {
  totalItems: presentationData.datasetStats.uniqueItems,
  avgReviewsPerProduct: presentationData.datasetStats.avgReviewsPerItem,
  medianReviewsPerProduct: 10.0,
};

// Review count distribution from real data
export const reviewCountBins = {
  users: presentationData.userBehaviorData.map(d => ({
    range: d.bin,
    count: d.count,
    pct: d.pct,
  })),
  items: presentationData.productPopularityBins.map(d => ({
    range: d.bin,
    count: d.count,
    avgRating: d.avgRating,
    variance: d.variance,
  })),
};

// User experience vs rating from real data
export const userExperienceVsRating = presentationData.userExperienceVsRating;

// Product popularity bins from real data
export const productPopularityBins = presentationData.productPopularityBins;
