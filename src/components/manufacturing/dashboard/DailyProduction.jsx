import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { dailyProduction } from "../../../data/manufacturingData";

export default function DailyProduction() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Daily Production
        </h2>

        <p className="text-gray-500 text-sm">
          Production output by day
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={dailyProduction}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="production"
            stroke="#991B1B"
            fill="#FEE2E2"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>

  );

}