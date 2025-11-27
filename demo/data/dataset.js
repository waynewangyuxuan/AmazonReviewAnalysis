// Dataset statistics - imported from presentation_data.json
import presentationData from './presentation_data.json';

// Core dataset stats
export const datasetStats = {
  originalSize: presentationData.datasetStats.originalSize,
  totalReviews: presentationData.datasetStats.afterFiltering,
  retentionRate: presentationData.datasetStats.retentionRate,
  uniqueUsers: presentationData.datasetStats.uniqueUsers,
  uniqueItems: presentationData.datasetStats.uniqueItems,
  sparsity: presentationData.datasetStats.sparsity,
  meanRating: presentationData.datasetStats.globalMean,
  avgReviewsPerUser: presentationData.datasetStats.avgReviewsPerUser,
  avgReviewsPerItem: presentationData.datasetStats.avgReviewsPerItem,
  timeStart: presentationData.datasetStats.timeStart,
  timeEnd: presentationData.datasetStats.timeEnd,
};

export const dataSplits = {
  train: { count: presentationData.datasetStats.trainSize, pct: 70 },
  val: { count: presentationData.datasetStats.valSize, pct: 15 },
  test: { count: presentationData.datasetStats.testSize, pct: 15 },
};

// Rating distribution from real data
export const ratingDistribution = presentationData.ratingDistribution;

// Yearly trends from real data
export const yearlyTrends = presentationData.yearlyTrends.map(d => ({
  year: d.year,
  count: d.count,
  avgRating: d.avgRating,
  stdRating: isNaN(d.std) ? null : d.std,
}));

// User behavior data from real data
export const userBehaviorData = presentationData.userBehaviorData;

// User experience vs rating from real data
export const userExperienceVsRating = presentationData.userExperienceVsRating;

// Product popularity bins from real data
export const productPopularityBins = presentationData.productPopularityBins;
