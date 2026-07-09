import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { monthlyConsumption } from "../../../data/inventoryData";

export default function MonthlyConsumption() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Monthly Consumption
        </h2>

        <p className="text-gray-500 text-sm">
          Material consumption over the last six months
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={monthlyConsumption}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="consumption"
            stroke="#dc2626"
            fill="#fecaca"
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}