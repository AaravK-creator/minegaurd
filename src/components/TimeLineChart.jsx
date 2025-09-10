import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function TimelineChart({ data }) {
  return (
    <LineChart width={600} height={250} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis domain={[0, 100]} />
      <Tooltip />
      <Line type="monotone" dataKey="risk" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
    </LineChart>
  );
}
