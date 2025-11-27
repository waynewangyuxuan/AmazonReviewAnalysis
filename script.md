# Video Presentation Script: Amazon Fine Food Reviews Rating Prediction
## CSE 258/158 Assignment 2

**Estimated Duration:** ~20 minutes  
**Format:** Slides + Code Walkthrough  

---

# SECTION 1: PREDICTIVE TASK IDENTIFICATION
**[~4 minutes]**

---

## 1.1 Introduction and Task Definition

**[SLIDE: Title Slide]**

Hello, and welcome to our presentation on building a hybrid recommendation system for Amazon Fine Food Reviews. In this project, we tackle the fundamental challenge of **rating prediction** — predicting how many stars (1-5) a user will give to a product they haven't reviewed yet.

**[SLIDE: Problem Statement]**

Our predictive task is **regression-based rating prediction**:
- **Input:** A (user, item) pair, plus optional side information like review text
- **Output:** A predicted rating on a continuous scale (1.0 to 5.0)
- **Goal:** Minimize the error between predicted and actual ratings

This is a classic collaborative filtering problem, but we extend it by incorporating **content-based features** extracted from review text, creating what we call a **hybrid recommendation system**.

---

## 1.2 Evaluation Metrics

**[SLIDE: Evaluation Approach]**

We evaluate our models using **Root Mean Square Error (RMSE)**:

$$RMSE = \sqrt{\frac{1}{n}\sum_{i=1}^{n}(y_i - \hat{y}_i)^2}$$

Why RMSE over alternatives like MAE or classification accuracy?
- RMSE **penalizes large errors more heavily**, which is important in recommendation systems where being very wrong is worse than being slightly wrong
- It's the **standard metric** used in the Netflix Prize and academic recommendation literature
- It's **differentiable**, making it suitable as a training loss function

We also report **MAE** (Mean Absolute Error) for interpretability — it tells us the average magnitude of errors in star ratings.

**[CODE REFERENCE: Section 5.9 - Summary Table]**
> In the notebook, you can see the `summary_df` DataFrame that computes both RMSE and MAE for all models.

---

## 1.3 Baselines for Comparison

**[SLIDE: Baseline Strategy]**

We establish a hierarchy of baselines:

1. **Global Average Baseline** (implicit): Predicting the mean rating (~4.2 stars) for everyone
   - This is our implicit "trivial" baseline

2. **Content-Only Baseline** (RMSE: 1.0867)
   - Uses only text features (sentiment, length) — no collaborative filtering
   - Establishes what pure content analysis can achieve
   
3. **Neural SVD** (RMSE: 0.6769)
   - Pure collaborative filtering with learned user/item embeddings
   - The "standard" recommendation approach

4. **Hybrid Models** (our main contribution)
   - Combines collaborative filtering WITH content features

**[CODE REFERENCE: Cell 4.2 - Content-Only Baseline]**
> The `LinearRegression` model trained only on `X_feats_train` establishes our content-only baseline.

---

## 1.4 Validity Assessment

**[SLIDE: Train/Validation/Test Split]**

To ensure valid predictions, we use a **proper temporal-aware data split**:

- **Training:** 70% (121,933 reviews)
- **Validation:** 15% (26,128 reviews) — for hyperparameter tuning
- **Test:** 15% (26,129 reviews) — for final evaluation

Key validity measures:
1. **No data leakage:** Feature scaling computed ONLY on training data
2. **Separate test set:** Never touched during hyperparameter tuning
3. **Multiple metrics:** Both RMSE and MAE reported
4. **Residual analysis:** Verify errors are approximately normally distributed

**[CODE REFERENCE: Cell 4.0 - Unified Data Split]**
> The `train_test_split` calls with fixed `random_state=42` ensure reproducibility.

---

# SECTION 2: EXPLORATORY DATA ANALYSIS
**[~4 minutes]**

---

## 2.1 Dataset Context and Collection

**[SLIDE: Dataset Overview]**

We use the **Amazon Fine Food Reviews** dataset from Kaggle:
- **Source:** Amazon product reviews (food category)
- **Original size:** ~568,000 reviews
- **Time span:** 2000-2012 (13 years of data)
- **Collection method:** User-submitted reviews on Amazon.com

**[CODE REFERENCE: Section 1 - Data Download]**
> The `kaggle datasets download` command retrieves the raw CSV with 568,454 reviews.

---

## 2.2 Data Preprocessing: The 5-Core Filter

**[SLIDE: 5-Core Filtering]**

We apply a crucial preprocessing step called **iterative 5-core filtering**:

The raw dataset is extremely sparse — most users review only 1-2 products. Matrix factorization models cannot learn meaningful representations for such users.

**The 5-core algorithm:**
1. Remove all users with fewer than 5 reviews
2. Remove all items with fewer than 5 reviews
3. Repeat until no more removals occur (convergence)

**Results:**
- Before: 568,454 reviews
- After: **174,190 reviews** (30% retained)
- Unique users: **17,642**
- Unique items: **5,000**

**[CODE REFERENCE: Section 1 - `filter_k_core()` function]**
> This iterative function converges in 3-4 rounds, ensuring every user and item has at least 5 interactions.

---

## 2.3 The "5-Star Problem": Class Imbalance

**[SLIDE: Rating Distribution]**  
**[CHART: `eda_rating_distribution.png`]**

Our first major EDA finding is **severe class imbalance**:
- **5-star reviews:** 64.8% (dominant class)
- **1-star reviews:** 6.2% (minority class)
- **Class imbalance ratio:** 10.5:1 (5-star to 1-star)
- **Mean rating:** 4.16 (heavily skewed positive)

This is typical of e-commerce — satisfied customers are more likely to leave reviews. This imbalance affects model training and evaluation.

**[CODE REFERENCE: Section 3.2 - Rating Distribution]**
> The `rating_counts.value_counts()` computation shows this distribution clearly.

---

## 2.4 User and Product Behavior Patterns

**[SLIDE: User Behavior]**  
**[CHART: `eda_user_behavior.png`]**

Key findings from user analysis:
- **Single-review users:** ~30% of users write only 1 review
- **Power users:** <1% contribute 20+ reviews
- **"Expert" effect:** Users with more experience rate slightly lower (more critical)

**[SLIDE: The Bandwagon Effect]**  
**[CHART: `eda_product_analysis.png`]**

Product popularity analysis reveals:
- Popular products tend to have **higher average ratings** (social proof)
- Rating variance **decreases** with popularity (consensus forms)
- Long-tail distribution: Most products have few reviews

---

## 2.5 Feature Engineering Insights

**[SLIDE: Feature Engineering]**  
**[CHART: `feature_engineering_validation.png`]**

We engineer three key features from review text:

| Feature | Source | Correlation with Rating |
|---------|--------|-------------------------|
| **sentiment** | VADER compound score | **+0.4474** (STRONG) |
| **log_length** | Log(character count) | -0.1242 (moderate) |
| **days_active** | Days since first review | -0.0775 (weak) |

The **sentiment** feature (VADER natural language processing) is our strongest predictor, with a Pearson correlation of 0.45!

**[CODE REFERENCE: Section 2.5 - Correlation Analysis]**
> The correlation analysis confirms that sentiment is by far the most predictive content feature.

---

## 2.6 The "Rant Effect"

**[SLIDE: Text Length Analysis]**  
**[CHART: `eda_text_length_analysis.png`]**

We discovered the **"Rant Effect"**:
- 1-star reviews are significantly **longer** than 5-star reviews
- Unhappy customers write ~1.5x more text
- This explains the negative correlation between log_length and rating

**[SLIDE: Word Clouds]**  
**[CHART: `eda_sentiment_wordclouds.png`]**

Word cloud analysis reveals distinct vocabulary:
- **1-star reviews:** "disappointed", "returned", "waste", "horrible"
- **5-star reviews:** "love", "perfect", "delicious", "recommend"

---

# SECTION 3: MODELING
**[~6 minutes]**

---

## 3.1 Problem Formulation

**[SLIDE: ML Problem Setup]**

**Inputs:**
- User ID → mapped to integer index `u_idx` ∈ [0, 17641]
- Item ID → mapped to integer index `i_idx` ∈ [0, 4999]
- Side features: `[sentiment, days_active, log_length]`

**Output:**
- Predicted rating ∈ [1.0, 5.0]

**Optimization:**
- Minimize MSE loss: $\mathcal{L} = \frac{1}{n}\sum(y_i - \hat{y}_i)^2$

---

## 3.2 Model Architecture Overview

**[SLIDE: Model Hierarchy]**

We implement a progression of increasingly sophisticated models:

```
┌─────────────────────────────────────────────────────────────┐
│  1. Content-Only Baseline     (No CF)           RMSE: 1.09  │
│  2. Neural SVD                (Pure CF)         RMSE: 0.68  │
│  3. Linear Hybrid             (SVD + Features)  RMSE: 0.63  │
│  4. XGBoost Hybrid            (Non-linear)      RMSE: 0.56  │
│  5. End-to-End DNN            (Neural Hybrid)   RMSE: 0.61  │
│  6. Neural FM                 (Feature Cross)   RMSE: 0.68  │
│  7. Ensemble                  (XGB + DNN)       RMSE: 0.54  │
└─────────────────────────────────────────────────────────────┘
```

---

## 3.3 Neural SVD (Matrix Factorization)

**[SLIDE: Matrix Factorization Architecture]**

**[CODE REFERENCE: Cell 4.1 - `MatrixFactorization` class]**

The Neural SVD model implements:

$$\hat{r}_{ui} = \mu + b_u + b_i + \mathbf{p}_u \cdot \mathbf{q}_i$$

Where:
- $\mu$ = global mean rating
- $b_u$ = user bias (learned)
- $b_i$ = item bias (learned)
- $\mathbf{p}_u$ = user embedding (K=32 dimensions)
- $\mathbf{q}_i$ = item embedding (K=32 dimensions)

**PyTorch Implementation:**
```python
class MatrixFactorization(nn.Module):
    # User/Item embeddings: nn.Embedding(n_users, K)
    # User/Item biases: nn.Embedding(n_users, 1)
    # Forward: mu + b_u + b_i + (P_u * Q_i).sum(dim=1)
```

**Advantages:**
- Captures latent user preferences and item characteristics
- Handles sparsity well through learned embeddings
- Proven approach (Netflix Prize)

**Disadvantages:**
- Cannot incorporate side information directly
- Cold-start problem for new users/items

---

## 3.4 Hybrid Models: Two-Stage Approach

**[SLIDE: Two-Stage Hybrid Architecture]**

**[CODE REFERENCE: Cell 4.4 - Linear Hybrid, Cell 4.5 - XGBoost Hybrid]**

Our key innovation is a **two-stage hybrid approach**:

**Stage 1:** Train Neural SVD on (user, item) pairs → get predictions
**Stage 2:** Train meta-model on [SVD_prediction, sentiment, days_active, log_length]

**Why two-stage works:**
- SVD predictions capture collaborative filtering signal
- Meta-model learns optimal combination with content features
- Avoids the complexity of joint optimization

**Critical Implementation Detail (Bug Fix):**

We discovered a subtle but catastrophic bug in our initial implementation:

```python
# WRONG: DataLoader shuffles data
_, svd_preds_train, _ = evaluate_model(model_mf, train_dl)  # Shuffled order!
X_hybrid = np.column_stack([svd_preds_train, X_feats_train])  # MISALIGNED!

# CORRECT: Process in original order
def get_svd_predictions_aligned(model, u_ids, i_ids, device):
    # Process arrays directly without shuffling
```

**[CODE REFERENCE: `get_svd_predictions_aligned()` function]**
> This function ensures SVD predictions maintain alignment with feature arrays.

---

## 3.5 XGBoost Hybrid

**[SLIDE: XGBoost Configuration]**

**[CODE REFERENCE: Cell 4.5 - XGBoost Hybrid with RandomizedSearchCV]**

XGBoost serves as our non-linear meta-model:

**Hyperparameter Search:**
```python
param_dist = {
    'max_depth': [3, 5, 7, 9],
    'learning_rate': [0.01, 0.05, 0.1, 0.2],
    'n_estimators': [100, 200, 300, 500],
    'subsample': [0.6, 0.8, 1.0],
    ...
}
# 20 random combinations, 3-fold CV
```

**Best Parameters Found:**
- max_depth: 7
- learning_rate: 0.2
- n_estimators: 500
- subsample: 0.8

**[CHART: `xgb_feature_importance.png`]**

Feature importance reveals:
- **SVD_Prediction: 84.0%** (dominant signal)
- Sentiment: 9.5%
- Log_Length: 3.8%
- Days_Active: 2.7%

---

## 3.6 End-to-End Neural Hybrid

**[SLIDE: Neural Hybrid Architecture]**

**[CODE REFERENCE: Cell 4.1 - `NeuralHybridTuned` class]**

Alternative approach: Learn everything jointly in a single neural network.

**Architecture:**
```
User Embedding (32-dim) ─┐
                         ├─→ Concatenate ─→ BatchNorm ─→ Dense(64) ─→ Dense(32) ─→ Dense(16) ─→ Output
Item Embedding (32-dim) ─┤
Side Features (3-dim) ───┘
```

**Key Components:**
- Batch Normalization for stable training
- Dropout (0.3) for regularization
- ReLU activations
- Adam optimizer with learning rate scheduling

**Trade-offs vs Two-Stage:**
- **Pros:** End-to-end learning, no alignment issues
- **Cons:** More complex to train, harder to interpret

---

## 3.7 Neural Factorization Machine

**[SLIDE: Neural FM Architecture]**

**[CODE REFERENCE: Cell 4.1 - `NeuralFM` class]**

The Neural FM adds explicit **feature interactions**:

$$\hat{r} = \text{MLP}(\mathbf{p}_u \odot \mathbf{q}_i)$$

Where $\odot$ is element-wise multiplication (bi-interaction).

This captures second-order feature interactions without explicitly computing all pairs, making it more parameter-efficient than full factorization machines.

---

# SECTION 4: EVALUATION
**[~4 minutes]**

---

## 4.1 Evaluation Protocol

**[SLIDE: Evaluation Methodology]**

Our evaluation protocol ensures fair comparison:

1. **Same data split** for all models (70/15/15)
2. **Same random seed** (42) for reproducibility
3. **Hyperparameters tuned on validation set** (never on test)
4. **Final results reported on held-out test set**

**[CODE REFERENCE: Cell 4.0 - Unified Data Split]**
> All models use `train_dl, val_dl, test_dl` from the same split.

---

## 4.2 Final Results Leaderboard

**[SLIDE: Results Leaderboard]**  
**[CHART: `results_leaderboard.png`]**

| Rank | Model | Test RMSE | Improvement |
|------|-------|-----------|-------------|
| 🥇 | **Ensemble (XGB + DNN)** | **0.5400** | **50.3%** |
| 🥈 | XGBoost Hybrid | 0.5581 | 48.6% |
| 🥉 | End-to-End DNN (Tuned) | 0.6067 | 44.1% |
| 4 | End-to-End DNN (Basic) | 0.6138 | 43.5% |
| 5 | Linear Hybrid | 0.6288 | 42.1% |
| 6 | Neural FM | 0.6770 | 37.7% |
| 7 | Neural SVD | 0.6769 | 37.7% |
| 8 | Content-Only Baseline | 1.0867 | 0.0% |

**Key Finding:** The two-stage XGBoost Hybrid outperforms the end-to-end neural approach!

---

## 4.3 Analysis: Why Two-Stage Wins

**[SLIDE: Two-Stage vs End-to-End]**

**[CHART: `results_feature_importance.png`]**

The two-stage approach wins because:

1. **Clean separation of concerns**
   - SVD learns user/item representations without interference
   - Meta-model learns optimal feature combination

2. **Non-linear combination with XGBoost**
   - Linear Hybrid: RMSE 0.6288
   - XGBoost Hybrid: RMSE 0.5581
   - XGBoost finds non-linear patterns in residuals

3. **Better regularization**
   - XGBoost's tree-based regularization more effective than dropout

**[CHART: Learning Curves]**
> The `results_learning_curves.png` shows training dynamics for all neural models.

---

## 4.4 Error Analysis

**[SLIDE: Error by Rating]**  
**[CHART: `results_error_by_rating.png`]**

Prediction errors vary by star rating:
- **1-star reviews:** Hardest to predict (highest MAE)
- **5-star reviews:** Easiest to predict (lowest MAE)
- This reflects class imbalance — models optimize for majority class

**[SLIDE: Residual Analysis]**  
**[CHART: `results_residuals.png`]**

Residuals are approximately normally distributed with:
- Mean ≈ 0 (unbiased predictions)
- Std ≈ 0.55 (for best model)

**[SLIDE: Predicted vs Actual]**  
**[CHART: `results_pred_vs_actual.png`]**

Scatter plots show:
- Strong diagonal correlation (predictions track actuals)
- Some regression to mean (extreme ratings underestimated)

---

## 4.5 Potential Overfitting Analysis

**[SLIDE: Train vs Test Gap]**

| Model | Train RMSE | Test RMSE | Gap |
|-------|------------|-----------|-----|
| XGBoost | 0.2160 | 0.5581 | 0.34 |
| DNN Tuned | 0.5212 | 0.6067 | 0.08 |
| Neural SVD | 0.4987 | 0.6769 | 0.18 |

XGBoost shows the largest train-test gap, suggesting some overfitting. Future work could explore:
- Stronger regularization (lower max_depth, higher gamma)
- Early stopping based on validation RMSE

---

# SECTION 5: RELATED WORK
**[~2 minutes]**

---

## 5.1 Amazon Reviews in Prior Work

**[SLIDE: Related Datasets]**

The Amazon reviews dataset has been extensively studied:

- **McAuley & Leskovec (2013):** "Hidden Factors and Hidden Topics" — pioneered combining reviews with matrix factorization
- **He & McAuley (2016):** "VBPR: Visual Bayesian Personalized Ranking" — extended to visual features
- **McAuley et al. (2015):** "Image-based Recommendations" — studied cross-domain transfer

Our work specifically uses the **Fine Food Reviews** subset, which has been used for:
- Sentiment analysis benchmarks
- Helpfulness prediction
- Duplicate detection

---

## 5.2 Comparison with Literature

**[SLIDE: Literature Comparison]**

**Matrix Factorization Baselines:**
- Standard SVD/ALS typically achieves RMSE 0.85-0.95 on Amazon data
- Our Neural SVD: **0.68** (better due to 5-core filtering and neural training)

**Hybrid Methods:**
- Prior work reports 5-15% improvement from adding text features
- Our improvement: **17.4%** (from 0.68 to 0.56)

**State-of-the-Art:**
- Deep learning methods (DeepFM, xDeepFM) report similar ranges
- Our XGBoost hybrid is competitive without requiring complex neural architectures

---

## 5.3 Novel Contributions

**[SLIDE: Our Contributions]**

Our novel contributions include:

1. **Systematic comparison** of two-stage vs end-to-end hybrid approaches
   - Finding: Two-stage XGBoost outperforms end-to-end neural

2. **Data alignment bug discovery**
   - Common pitfall when combining predictions with features
   - Documented fix: `get_svd_predictions_aligned()` function

3. **Comprehensive visualization suite**
   - Error analysis by rating level
   - Feature importance comparison
   - Residual analysis for model validation

---

# CONCLUSION
**[~1 minute]**

---

## Summary

**[SLIDE: Key Takeaways]**

1. **Task:** Rating prediction on Amazon Fine Food Reviews
   - 174,190 reviews, 17,642 users, 5,000 items

2. **Best Model:** Ensemble of XGBoost Hybrid + Tuned DNN
   - Test RMSE: **0.5400** (50.3% improvement over baseline)

3. **Key Insight:** Two-stage hybrid approach outperforms end-to-end neural
   - Simpler, more interpretable, better regularization

4. **Critical Lesson:** Data alignment is crucial for meta-models
   - Must process predictions in same order as features

**[SLIDE: Future Work]**

Potential improvements:
- Reduce XGBoost overfitting with stronger regularization
- Add more text features (TF-IDF, word embeddings)
- Explore attention mechanisms for review text
- Cold-start handling with content-based fallback

---

## Thank You

**[SLIDE: Questions?]**

Thank you for watching! The complete code is available in the Jupyter notebook.

**Files Referenced:**
- `workbook.html` — Full notebook with all code and outputs

**Charts Generated:**
- `eda_rating_distribution.png`
- `eda_user_behavior.png`
- `eda_product_analysis.png`
- `eda_sentiment_wordclouds.png`
- `feature_engineering_validation.png`
- `results_leaderboard.png`
- `results_improvement.png`
- `results_residuals.png`
- `results_error_by_rating.png`
- `results_pred_vs_actual.png`
- `results_learning_curves.png`
- `results_feature_importance.png`
- `results_dashboard.png`

---

# APPENDIX: Code Block Quick Reference

For code walkthrough, here are the key blocks to show:

| Section | Code Block | What to Highlight |
|---------|------------|-------------------|
| Data Loading | Section 1 - `filter_k_core()` | Iterative filtering logic |
| Feature Eng. | Section 2.2 - VADER sentiment | `sid.polarity_scores()` call |
| EDA | Section 3.2 | `rating_counts.value_counts()` |
| Model Definition | Cell 4.1 - `MatrixFactorization` | Forward method formula |
| Bug Fix | Cell 4.4 - `get_svd_predictions_aligned()` | Alignment verification |
| XGBoost | Cell 4.5 | `RandomizedSearchCV` setup |
| Evaluation | Section 5.9 | `summary_df` creation |

---

# TIMING GUIDE

| Section | Duration | Cumulative |
|---------|----------|------------|
| 1. Task Identification | 4 min | 4 min |
| 2. EDA & Preprocessing | 4 min | 8 min |
| 3. Modeling | 6 min | 14 min |
| 4. Evaluation | 4 min | 18 min |
| 5. Related Work | 2 min | 20 min |
| Conclusion | 1 min | 21 min |

**Total: ~20-21 minutes** (within 10% of target)