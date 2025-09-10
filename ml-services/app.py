from fastapi import FastAPI
import pickle
import pandas as pd
import os

app = FastAPI()

# Load trained model bundle
MODEL_PATH = "../models/model_bundle.pkl"

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError("❌ Model file not found. Run ml_train.py first!")

with open(MODEL_PATH, "rb") as f:
    model_bundle = pickle.load(f)

model = model_bundle["model"]
scaler = model_bundle["scaler"]
features = model_bundle["features"]

@app.get("/")
def home():
    return {"message": "ML Service running"}

@app.get("/score")
def score():
    try:
        # Load latest sensor data
        df = pd.read_csv("../ml-training/data/sensors.csv")
        latest = df.iloc[-1]

        # Extract only the features used in training
        X = latest[features].values.reshape(1, -1)
        X_scaled = scaler.transform(X)

        # Predict risk probability (0–100%)
        risk = model.predict_proba(X_scaled)[0][1] * 100

        # Define risk level
        if risk >= 70:
            level = "high"
        elif risk >= 40:
            level = "medium"
        else:
            level = "low"

        return {
            "risk_score": round(risk, 2),
            "level": level,
            "data": latest.to_dict()
        }
    except Exception as e:
        return {"error": str(e)}
