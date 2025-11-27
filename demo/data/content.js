// Text content and code snippets for the presentation

export const codeSnippets = {
  rmseMetric: `# Root Mean Square Error
RMSE = √(1/n × Σ(actual - predicted)²)

# Our evaluation protocol
from sklearn.metrics import mean_squared_error
rmse = np.sqrt(mean_squared_error(y_true, y_pred))`,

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
