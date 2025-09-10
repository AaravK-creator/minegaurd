import axios from "axios";

const API = "http://localhost:8000"; // backend URL

export async function getLatestRisk() {
  const res = await axios.get(`${API}/latest`);
  return res.data;
}

export async function replaySimulation() {
  const res = await axios.get(`${API}/replay_simulation`);
  return res.data;
}
