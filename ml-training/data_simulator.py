# data_simulator.py
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import os

os.makedirs("../data", exist_ok=True)

def simulate(duration_hours=4, freq_s=5):
    start = datetime.utcnow().replace(microsecond=0)
    end = start + timedelta(hours=duration_hours)
    timestamps = pd.date_range(start, end, freq=f"{freq_s}S")

    np.random.seed(42)
    ae = np.abs(np.random.normal(0.01, 0.005, size=len(timestamps)))
    tilt = np.random.normal(0.0, 0.005, size=len(timestamps))
    strain = np.random.normal(0.0, 0.002, size=len(timestamps))

    # Inject event in the middle
    mid = len(timestamps)//2
    for i in range(mid, mid + int(60/freq_s)):
        ae[i] += np.random.uniform(0.02, 0.08)
        tilt[i] += np.random.uniform(0.01, 0.03)
        strain[i] += np.random.uniform(0.005, 0.02)

    sensors = pd.DataFrame({
        "timestamp": timestamps,
        "ae": ae,
        "tilt": tilt,
        "strain": strain
    })
    sensors.to_csv("../data/sensors.csv", index=False)

    weather_t = pd.date_range(start, end, freq="1T")
    rain = np.zeros(len(weather_t))
    rain_mid = len(weather_t)//2
    rain[rain_mid:rain_mid+5] = np.random.uniform(1.0,5.0,size=5)
    weather = pd.DataFrame({"timestamp": weather_t, "rain_mm": rain})
    weather.to_csv("../data/weather.csv", index=False)

    event_start = timestamps[mid]
    events = pd.DataFrame([{"event_id":1, "start_ts": event_start, "end_ts": event_start + pd.Timedelta(seconds=60), "severity":2}])
    events.to_csv("../data/events.csv", index=False)

    print("Saved: ../data/sensors.csv, weather.csv, events.csv")

if __name__ == "__main__":
    simulate()
