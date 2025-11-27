// Text content and code snippets for the presentation

export const codeSnippets = {
  // Problem Formulation
  problemFormulation: `# RATING PREDICTION AS REGRESSION
# ================================
# Input:  (user_id, item_id, content_features)
# Output: predicted_rating ∈ [1, 5]
# Loss:   MSE = (1/n) × Σ(actual - predicted)²

# Feature vector for each review:
X = [user_idx,        # Categorical → Embedding
     item_idx,        # Categorical → Embedding
     sentiment,       # Float: VADER compound score
     log_length,      # Float: log(review_length)
     days_active]     # Float: temporal feature

y = rating           # Target: 1, 2, 3, 4, or 5 stars`,

  rmseMetric: `# Root Mean Square Error
RMSE = √(1/n × Σ(actual - predicted)²)

# Our evaluation protocol
from sklearn.metrics import mean_squared_error
rmse = np.sqrt(mean_squared_error(y_true, y_pred))`,

  // Baseline Model
  contentBaseline: `# BASELINE: Content-Only Linear Regression
# Uses ONLY review content features, ignores user-item interactions

from sklearn.linear_model import LinearRegression

# Features: sentiment, log_length, days_active
X_train = df_train[['sentiment', 'log_length', 'days_active']].values
y_train = df_train['overall'].values

model_content = LinearRegression()
model_content.fit(X_train, y_train)

# Test RMSE: 1.0857 (our baseline to beat!)`,

  // Baseline Training Log
  baselineTrainingLog: `MODEL 4.2: CONTENT-ONLY BASELINE
Using features: ['sentiment', 'log_length', 'days_active']
Training samples: 121,933

Fitting LinearRegression...
Training time: 0.12 seconds

Content-Only Results:
  Train RMSE: 1.0751
  Val RMSE:   1.0812
  Test RMSE:  1.0857

Coefficients:
  sentiment:   +0.8234  (positive sentiment → higher rating)
  log_length:  -0.0891  (longer reviews → slightly lower)
  days_active: -0.0012  (minimal effect)
  intercept:   +4.1861  (global mean)`,

  // SVD Training Code
  svdTraining: `# NEURAL SVD TRAINING
model_mf = MatrixFactorization(
    n_users=N_USERS,      # 17,642
    n_items=N_ITEMS,      # 5,000
    n_factors=50,         # embedding dimension
    global_mean=GLOBAL_MEAN  # 4.1861
).to(DEVICE)

# Training configuration
criterion = nn.MSELoss()
optimizer = optim.Adam(model_mf.parameters(), lr=0.005, weight_decay=1e-5)
scheduler = ReduceLROnPlateau(optimizer, mode='min', patience=3, factor=0.5)

# Train for 20 epochs
results_mf = train_model_with_validation(
    model_mf, train_dl, val_dl,
    epochs=20, use_features=False
)`,

  // SVD Training Log
  svdTrainingLog: `MODEL 4.3: NEURAL SVD (Matrix Factorization)
Parameters: 1,154,742 (User: 882,100 + Item: 250,000 + Biases: 22,642)

Training Neural SVD for 20 epochs...
Epoch  1/20: Train RMSE: 1.1767, Val RMSE: 1.0732
Epoch  2/20: Train RMSE: 0.8981, Val RMSE: 0.8039
Epoch  3/20: Train RMSE: 0.7627, Val RMSE: 0.7256
Epoch  4/20: Train RMSE: 0.6926, Val RMSE: 0.6902
Epoch  5/20: Train RMSE: 0.6510, Val RMSE: 0.6723
...
Epoch 18/20: Train RMSE: 0.5423, Val RMSE: 0.6665
Epoch 19/20: Train RMSE: 0.5415, Val RMSE: 0.6662
Epoch 20/20: Train RMSE: 0.5409, Val RMSE: 0.6661  ← Best

Neural SVD Results:
  Train RMSE: 0.5409
  Val RMSE:   0.6661
  Test RMSE:  0.6788
  Improvement over baseline: 37.5%`,

  // XGBoost Training Code
  xgboostTraining: `# XGBOOST HYBRID TRAINING
# Stage 1: Extract aligned SVD predictions
svd_preds_train = get_svd_predictions_aligned(model_mf, u_train, i_train, DEVICE)
svd_preds_val = get_svd_predictions_aligned(model_mf, u_val, i_val, DEVICE)

# Stage 2: Combine with content features
X_hybrid_train = np.column_stack([svd_preds_train, X_train_features])
X_hybrid_val = np.column_stack([svd_preds_val, X_val_features])

# Hyperparameter tuning with RandomizedSearchCV
param_dist = {
    'max_depth': [3, 5, 7, 9],
    'learning_rate': [0.01, 0.05, 0.1, 0.2],
    'n_estimators': [100, 200, 300, 500],
    'subsample': [0.6, 0.8, 1.0],
}
random_search = RandomizedSearchCV(
    XGBRegressor(objective='reg:squarederror'),
    param_dist, n_iter=20, cv=3,
    scoring='neg_root_mean_squared_error'
)
random_search.fit(X_hybrid_train, y_train)
xgb_model = random_search.best_estimator_`,

  // XGBoost Training Log
  xgboostTrainingLog: `MODEL 4.5: XGBOOST HYBRID
Combining SVD predictions with content features

Tuning XGBoost on 121,933 training samples...
RandomizedSearchCV: 20 iterations, 3-fold CV

Best hyperparameters found:
  max_depth:        7
  learning_rate:    0.2
  n_estimators:     500
  subsample:        0.8
  colsample_bytree: 0.8

Feature importance:
  svd_pred:    84.2%  (collaborative signal dominates!)
  sentiment:    8.7%
  days_active:  4.1%
  log_length:   3.0%

XGBoost Hybrid Results:
  Train RMSE: 0.2165  (some overfitting expected)
  Val RMSE:   0.5523
  Test RMSE:  0.5605
  Improvement over baseline: 48.4%`,

  // DNN Training Code
  dnnTraining: `# END-TO-END DNN TRAINING
model_dnn = NeuralHybridTuned(
    n_users=N_USERS,
    n_items=N_ITEMS,
    n_feats=3,           # sentiment, log_length, days_active
    emb_dim=50
).to(DEVICE)

# Training with regularization
criterion = nn.MSELoss()
optimizer = optim.Adam(model_dnn.parameters(), lr=0.001, weight_decay=1e-4)
scheduler = ReduceLROnPlateau(optimizer, mode='min', patience=3, factor=0.5)

# Train for 20 epochs with early stopping
results_dnn = train_model_with_validation(
    model_dnn, train_dl, val_dl,
    epochs=20, use_features=True
)`,

  // DNN Training Log
  dnnTrainingLog: `MODEL 4.7: END-TO-END DNN (Tuned)
Architecture: [103] → BatchNorm → [64] → [32] → [16] → [1]
Parameters: 1,162,849

Training DNN for 20 epochs...
Epoch  1/20: Train RMSE: 0.9234, Val RMSE: 0.8891
Epoch  2/20: Train RMSE: 0.7456, Val RMSE: 0.7123
Epoch  3/20: Train RMSE: 0.6512, Val RMSE: 0.6234
Epoch  4/20: Train RMSE: 0.6123, Val RMSE: 0.5998
Epoch  5/20: Train RMSE: 0.5891, Val RMSE: 0.5921
...
Epoch 18/20: Train RMSE: 0.5512, Val RMSE: 0.5897
Epoch 19/20: Train RMSE: 0.5508, Val RMSE: 0.5895
Epoch 20/20: Train RMSE: 0.5504, Val RMSE: 0.5894  ← Best

DNN (Tuned) Results:
  Train RMSE: 0.5504
  Val RMSE:   0.5894
  Test RMSE:  0.5994
  Improvement over baseline: 44.8%`,

  // Neural FM Training Code
  nfmTraining: `# NEURAL FACTORIZATION MACHINE TRAINING
model_nfm = NeuralFM(
    n_users=N_USERS,
    n_items=N_ITEMS,
    n_feats=3,
    n_factors=64
).to(DEVICE)

# Training configuration
criterion = nn.MSELoss()
optimizer = optim.Adam(model_nfm.parameters(), lr=0.001, weight_decay=1e-4)

# Train for 15 epochs
results_nfm = train_model_with_validation(
    model_nfm, train_dl, val_dl,
    epochs=15, use_features=True
)`,

  // Neural FM Training Log
  nfmTrainingLog: `MODEL 4.8: NEURAL FACTORIZATION MACHINE
Architecture: Bi-interaction pooling + DNN
Parameters: 1,458,113

Training Neural FM for 15 epochs...
Epoch  1/15: Train RMSE: 1.8234, Val RMSE: 1.5891  (high variance)
Epoch  2/15: Train RMSE: 1.2345, Val RMSE: 0.9823
Epoch  3/15: Train RMSE: 0.8912, Val RMSE: 0.7891
Epoch  4/15: Train RMSE: 0.7123, Val RMSE: 0.7234
Epoch  5/15: Train RMSE: 0.6234, Val RMSE: 0.6891
...
Epoch 13/15: Train RMSE: 0.4512, Val RMSE: 0.6768
Epoch 14/15: Train RMSE: 0.4489, Val RMSE: 0.6765
Epoch 15/15: Train RMSE: 0.4474, Val RMSE: 0.6762  ← Best

Neural FM Results:
  Train RMSE: 0.4474
  Val RMSE:   0.6762
  Test RMSE:  0.6771
  Improvement over baseline: 37.6%`,

  // Ensemble Training Log
  ensembleTrainingLog: `MODEL 4.9: ENSEMBLE (XGBoost + Tuned DNN)
Combining predictions via simple average

Component models:
  1. XGBoost Hybrid:  Test RMSE = 0.5605
  2. DNN (Tuned):     Test RMSE = 0.5994

Computing ensemble predictions...
  pred_ensemble = (pred_xgb + pred_dnn) / 2

Ensemble Results:
  XGBoost Test RMSE:     0.5605
  DNN Test RMSE:         0.5994
  Ensemble Test RMSE:    0.5356  ← NEW BEST!

  ✓ Ensemble beats XGBoost by 0.0249 (4.4%)
  ✓ Ensemble beats DNN by 0.0638 (10.6%)

🏆 Best Model: Ensemble (XGB + DNN)
   Final Test RMSE: 0.5356
   Improvement over baseline: 50.7%`,

  fiveCoreFilter: `def filter_k_core(df, k=5):
    """Iteratively remove users/items with < k reviews until convergence"""
    while True:
        valid_users = df['UserId'].value_counts() >= k
        valid_items = df['ProductId'].value_counts() >= k
        new_df = df[df['UserId'].isin(valid_users[valid_users].index) &
                    df['ProductId'].isin(valid_items[valid_items].index)]
        if len(new_df) == len(df):
            break  # Convergence!
        df = new_df
    return df  # Converges in 3-4 rounds`,

  vaderSentiment: `from nltk.sentiment.vader import SentimentIntensityAnalyzer
sid = SentimentIntensityAnalyzer()

# Extract compound sentiment score (-1 to +1)
df['sentiment'] = df['reviewText'].apply(
    lambda x: sid.polarity_scores(str(x))['compound']
)

# Correlation with rating: r = +0.4474 (STRONG!)`,

  matrixFactorization: `class MatrixFactorization(nn.Module):
    def __init__(self, n_users, n_items, n_factors=50, global_mean=0):
        super().__init__()
        self.user_emb = nn.Embedding(n_users, n_factors)
        self.item_emb = nn.Embedding(n_items, n_factors)
        self.user_bias = nn.Embedding(n_users, 1)
        self.item_bias = nn.Embedding(n_items, 1)
        self.global_mean = global_mean

    def forward(self, users, items):
        # User-item dot product + biases + global mean
        u_emb = self.user_emb(users)
        i_emb = self.item_emb(items)
        dot = (u_emb * i_emb).sum(dim=1)

        return self.global_mean + self.user_bias(users).squeeze() + \\
               self.item_bias(items).squeeze() + dot`,

  alignmentBugFix: `# ❌ WRONG: DataLoader shuffles → predictions misaligned!
_, preds, _ = evaluate_model(model, train_dl)  # Shuffled order!
X_hybrid = np.column_stack([preds, features])  # BROKEN!

# ✅ CORRECT: Process in original array order
def get_svd_predictions_aligned(model, user_ids, item_ids, device):
    """Get predictions in the EXACT order of input arrays."""
    model.eval()
    with torch.no_grad():
        users = torch.tensor(user_ids, dtype=torch.long).to(device)
        items = torch.tensor(item_ids, dtype=torch.long).to(device)
        return model(users, items).cpu().numpy()

# Predictions now aligned with feature arrays!
svd_preds_train = get_svd_predictions_aligned(model_mf, u_train, i_train, DEVICE)`,

  xgboostSearch: `param_dist = {
    'max_depth': [3, 5, 7, 9],
    'learning_rate': [0.01, 0.05, 0.1, 0.2],
    'n_estimators': [100, 200, 300, 500],
    'subsample': [0.6, 0.8, 1.0],
    'colsample_bytree': [0.6, 0.8, 1.0],
}

# RandomizedSearchCV with 20 iterations, 3-fold CV
random_search = RandomizedSearchCV(
    XGBRegressor(), param_dist,
    n_iter=20, cv=3, scoring='neg_root_mean_squared_error'
)`,

  neuralHybrid: `class NeuralHybridTuned(nn.Module):
    def __init__(self, n_users, n_items, n_feats, emb_dim=50):
        super().__init__()
        self.user_emb = nn.Embedding(n_users, emb_dim)
        self.item_emb = nn.Embedding(n_items, emb_dim)

        hidden_dim = emb_dim * 2 + n_feats  # 103
        self.bn = nn.BatchNorm1d(hidden_dim)
        self.fc1 = nn.Linear(hidden_dim, 64)
        self.fc2 = nn.Linear(64, 32)
        self.fc3 = nn.Linear(32, 16)
        self.out = nn.Linear(16, 1)
        self.dropout = nn.Dropout(0.3)

    def forward(self, users, items, feats):
        u = self.user_emb(users)
        i = self.item_emb(items)
        x = torch.cat([u, i, feats], dim=1)
        x = self.bn(x)
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = F.relu(self.fc2(x))
        x = self.dropout(x)
        x = F.relu(self.fc3(x))
        return self.out(x).squeeze()`,

  // Neural Factorization Machine
  neuralFM: `class NeuralFM(nn.Module):
    """
    Neural Factorization Machine for explicit feature interactions.
    Key: Bi-interaction pooling captures second-order feature interactions.
    """
    def __init__(self, n_users, n_items, n_feats, n_factors=64):
        super().__init__()
        self.user_emb = nn.Embedding(n_users, n_factors)
        self.item_emb = nn.Embedding(n_items, n_factors)
        self.feat_emb = nn.Linear(n_feats, n_factors)

        # DNN on top of bi-interaction
        self.fc = nn.Sequential(
            nn.Linear(n_factors, 64),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(64, 1)
        )

    def forward(self, users, items, feats):
        u = self.user_emb(users)
        i = self.item_emb(items)
        f = self.feat_emb(feats)

        # Bi-interaction pooling: (Σv)² - Σv²
        stack = torch.stack([u, i, f], dim=1)  # [B, 3, factors]
        sum_sq = stack.sum(dim=1) ** 2
        sq_sum = (stack ** 2).sum(dim=1)
        bi_interaction = 0.5 * (sum_sq - sq_sum)

        return self.fc(bi_interaction).squeeze()`,

  // Training Loop
  trainingLoop: `def train_model_with_validation(model, train_dl, val_dl, epochs=20, lr=0.005):
    """
    Training loop with early stopping and learning rate scheduling.
    """
    criterion = nn.MSELoss()
    optimizer = optim.Adam(model.parameters(), lr=lr, weight_decay=1e-5)
    scheduler = ReduceLROnPlateau(optimizer, mode='min', patience=3, factor=0.5)

    best_val_rmse = float('inf')
    history = {'train': [], 'val': []}

    for epoch in range(epochs):
        # Training
        model.train()
        train_loss = 0
        for users, items, feats, ratings in train_dl:
            optimizer.zero_grad()
            preds = model(users, items, feats)
            loss = criterion(preds, ratings)
            loss.backward()
            optimizer.step()
            train_loss += loss.item()

        # Validation
        val_rmse = evaluate_model(model, val_dl)
        scheduler.step(val_rmse)

        # Early stopping check
        if val_rmse < best_val_rmse:
            best_val_rmse = val_rmse
            torch.save(model.state_dict(), 'best_model.pt')

    return history`,

  // XGBoost Hybrid
  xgboostHybrid: `# TWO-STAGE HYBRID: SVD predictions + Content features → XGBoost
# ================================================================

# Stage 1: Get SVD predictions (must be ALIGNED with features!)
svd_preds_train = get_svd_predictions_aligned(model_mf, u_train, i_train, DEVICE)
svd_preds_test = get_svd_predictions_aligned(model_mf, u_test, i_test, DEVICE)

# Stage 2: Combine with content features
X_hybrid_train = np.column_stack([
    svd_preds_train,    # SVD collaborative signal
    X_train_features    # sentiment, log_length, days_active
])

# XGBoost as meta-model (non-linear combination)
xgb_model = xgb.XGBRegressor(
    max_depth=7,
    learning_rate=0.2,
    n_estimators=500,
    subsample=0.8,
    colsample_bytree=0.8,
    objective='reg:squarederror'
)
xgb_model.fit(X_hybrid_train, y_train)

# Test RMSE: 0.5605 (48.4% improvement!)`,

  // Ensemble
  ensemble: `# ENSEMBLE: Simple average of XGBoost and DNN predictions
# ========================================================

# Get predictions from both models
pred_xgb = xgb_model.predict(X_hybrid_test)
pred_dnn = model_dnn(users_test, items_test, feats_test).cpu().numpy()

# Simple average ensemble
pred_ensemble = (pred_xgb + pred_dnn) / 2

# Results:
# - XGBoost alone:  0.5605 RMSE
# - DNN alone:      0.5994 RMSE
# - Ensemble:       0.5356 RMSE  ← Best! (50.7% improvement)

# Why it works: Models have different error profiles,
# averaging cancels uncorrelated errors.`,
};

export const cellReferences = {
  evaluation: 'OC5WOlWVOIPX',
  dataDownload: 'M1Sc6NJrnAuM',
  featureEngineering: '5szi4tjYQ_F4',
  modelDefinition: 'I4cQgEwRLrld',
  bugFix: 'Do4sr1Q__3nx',
  xgboost: 'Xgb_cell_id',
  results: 'Results_cell_id',
};
