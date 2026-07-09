import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { componentCost } from "../../../data/bomData";

const COLORS = [
  "#991B1B",
  "#2563EB",
  "#16A34A",
  "#F59E0B",
  "#7C3AED",
];

export default function ComponentCostDistribution() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Component Cost Distribution
        </h2>

        <p className="text-gray-500 text-sm">
          Material cost contribution
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <PieChart>

          <Pie
            data={componentCost}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >

            {componentCost.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );
}