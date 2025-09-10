import { useState, useEffect } from "react";
import { getLatestRisk, replaySimulation } from "./services/api";
import RiskGauge from "./components/RiskGauge";
import TimelineChart from "./components/TimelineChart";

export default function App() {
  const [riskData, setRiskData] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = await getLatestRisk();
        setRiskData(data);

        setTimeline((prev) => [
          ...prev.slice(-19),
          { time: new Date().toLocaleTimeString(), risk: data.risk_score },
        ]);

        if (data.risk_score >= 70) {
          setAlerts((prev) => [
            {
              msg: `⚠ High risk detected (${data.risk_score}%)`,
              time: new Date().toLocaleTimeString(),
            },
            ...prev,
          ]);
        }
      } catch (err) {
        console.error("Backend error:", err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleReplay = async () => {
    await replaySimulation();
    alert("▶ Replay started!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900 text-white flex">
      {/* Left Sidebar */}
      <aside className="w-24 bg-gradient-to-b from-blue-800 to-gray-800 flex flex-col items-center justify-center shadow-2xl">
        <h1 className="rotate-[-90deg] text-2xl font-extrabold text-blue-200 tracking-wide">
          MineGuard AI
        </h1>
      </aside>

      {/* Main Content + Right Panel */}
      <main className="flex-1 flex flex-row p-6 gap-6">
        {/* Dashboard Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Risk Gauge */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-3 text-blue-200">
              Current Risk Level
            </h2>
            {riskData ? (
              <RiskGauge value={riskData.risk_score} />
            ) : (
              <p className="text-gray-400">Loading...</p>
            )}
          </div>

          {/* Alerts */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-3 text-blue-200">Alerts</h2>
            {alerts.length === 0 ? (
              <p className="text-gray-400">No alerts yet</p>
            ) : (
              <ul className="space-y-2">
                {alerts.map((a, i) => (
                  <li
                    key={i}
                    className="p-3 bg-red-600/20 border border-red-400 rounded-lg text-red-300 font-medium"
                  >
                    {a.time} — {a.msg}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Timeline */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-200">
                Risk Timeline
              </h2>
              <button
                onClick={handleReplay}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
              >
                ▶ Replay Simulation
              </button>
            </div>
            <TimelineChart data={timeline} />
          </div>
        </div>

        {/* Right Panel: Mine Info */}
        <aside className="w-80 bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 hidden xl:block">
          <h2 className="text-xl font-semibold text-blue-200 mb-4">Mine Info</h2>
          <p>
            <span className="font-bold">Site:</span> Simulated Mine
          </p>
          <p>
            <span className="font-bold">Location:</span> Uttarakhand, India
          </p>
          <p>
            <span className="font-bold">Last Update:</span>{" "}
            {new Date().toLocaleTimeString()}
          </p>
          <p className="mt-4">
            <span className="font-bold">Status:</span>{" "}
            {riskData ? (
              <span
                className={`${
                  riskData.risk_score >= 70
                    ? "text-red-400"
                    : riskData.risk_score >= 40
                    ? "text-yellow-400"
                    : "text-green-400"
                } font-bold`}
              >
                {riskData.level.toUpperCase()}
              </span>
            ) : (
              <span className="text-gray-400">Loading...</span>
            )}
          </p>
        </aside>
      </main>
    </div>
  );
}
