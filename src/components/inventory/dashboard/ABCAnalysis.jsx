import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { abcAnalysis } from "../../../data/inventoryData";

const COLORS = [
  "#dc2626",
  "#f59e0b",
  "#16a34a",
];

export default function ABCAnalysis() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          ABC Analysis
        </h2>

        <p className="text-gray-500 text-sm">
          Inventory classification based on value
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>

          <Pie
            data={abcAnalysis}
            dataKey="value"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={60}
            label={({ category, value }) => `${category} (${value}%)`}
          >
            {abcAnalysis.map((entry, index) => (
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