import React from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export default function RiskGauge({ value }) {
  const data = [{ name: "risk", value, fill: value >= 70 ? "#ef4444" : value >= 40 ? "#facc15" : "#22c55e" }];

  return (
    <div className="flex flex-col items-center">
      <RadialBarChart
        width={200}
        height={200}
        cx="50%"
        cy="50%"
        innerRadius="80%"
        outerRadius="100%"
        barSize={20}
        data={data}
        startAngle={180}
        endAngle={0}
      >
        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
        <RadialBar dataKey="value" cornerRadius={10} />
      </RadialBarChart>
      <p className="text-xl font-bold mt-2">{value.toFixed(1)}%</p>
    </div>
  );
}
