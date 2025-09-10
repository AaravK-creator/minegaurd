import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import pickle
import os

# Ensure models folder exists
os.makedirs("../models", exist_ok=True)

# Load the simulated data
df = pd.read_csv("data/sensors.csv")

# Show columns for debugging
print("Columns found in sensors.csv:", df.columns.tolist())

# Select features (all numeric except timestamp)
features = [col for col in df.columns if col.lower() != "timestamp"]
print("Using features:", features)

X = df[features].values

# For prototype: generate fake binary labels (0 = safe, 1 = risky)
# In real use, you'd replace this with actual labeled rockfall events
y = np.random.randint(0, 2, len(X))

# Scale features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train model
model = RandomForestClassifier(n_estimators=50, random_state=42)
model.fit(X_scaled, y)

# Save everything in one bundle
bundle = {
    "model": model,
    "scaler": scaler,
    "features": features
}

with open("../models/model_bundle.pkl", "wb") as f:
    pickle.dump(bundle, f)

print("✅ Model trained and saved to ../models/model_bundle.pkl")
