// Model results - imported from presentation_data.json
import presentationData from './presentation_data.json';

// Model results with additional metadata
export const modelResults = presentationData.modelResults.map(m => ({
  ...m,
  shortName: m.name.split(' ')[0],
  type: m.name.includes('Ensemble') ? 'Simple Average Ensemble' :
        m.name.includes('XGBoost') ? 'XGBoost (Meta-Model)' :
        m.name.includes('DNN') ? 'Neural Hybrid' :
        m.name.includes('Linear') ? 'Linear Regression (Meta-Model)' :
        m.name.includes('Neural FM') ? 'Neural Factorization Machine' :
        m.name.includes('Neural SVD') ? 'Matrix Factorization' :
        'Linear Regression',
}));

// XGBoost feature importance from real data
export const xgbFeatureImportance = presentationData.xgbFeatureImportance.map(f => ({
  name: f.name.replace('_', ' '),
  importance: f.importance,
  color: f.color,
}));

// Linear hybrid coefficients from real data
export const linearCoefficients = presentationData.linearCoefficients.map(c => ({
  name: c.name.replace('_', ' '),
  coef: c.coef,
  color: c.color,
}));

// XGBoost best hyperparameters
export const xgbHyperparameters = {
  max_depth: 7,
  learning_rate: 0.2,
  n_estimators: 500,
  subsample: 0.8,
  colsample_bytree: 0.8,
};

// Error by rating from real data
export const errorByRating = presentationData.errorByRating.map(d => ({
  rating: d.rating,
  count: d.count,
  svdMean: d.svdMAE,
  xgbMean: d.xgbMAE,
  dnnMean: d.dnnMAE,
}));

// Learning curves from real data - already in epoch format
export const learningCurves = {
  svd: presentationData.learningCurves.svd,
  dnnBasic: presentationData.learningCurves.dnnBasic,
  dnnTuned: presentationData.learningCurves.dnnTuned,
  nfm: presentationData.learningCurves.nfm,
};

// Residual statistics from real data
export const residualStats = presentationData.residualStats;

// Residual histograms from real data
export const residualHistograms = presentationData.residualHistograms;

// Predicted vs actual samples from real data
export const predVsActual = presentationData.predVsActual;

// Neural architecture config
export const neuralConfig = {
  svd: {
    embeddingDim: 50,
    nUsers: presentationData.datasetStats.uniqueUsers,
    nItems: presentationData.datasetStats.uniqueItems,
    bestEpoch: 20,
    bestValRmse: 0.6661,
  },
  dnn: {
    embeddingDim: 50,
    hiddenLayers: [64, 32, 16],
    dropout: 0.3,
    batchNorm: true,
  },
};
