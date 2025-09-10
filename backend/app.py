from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ML_SERVICE_URL = "http://127.0.0.1:8001/score"

@app.get("/")
def home():
    return {"message": "Backend running"}

@app.get("/latest")
def latest():
    try:
        # call ML service
        res = requests.get(ML_SERVICE_URL)
        if res.status_code == 200:
            return res.json()
        else:
            return {"error": "ML service not responding"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/replay_simulation")
def replay():
    # Placeholder — in real demo you can replay CSV data
    return {"message": "Replay started"}
