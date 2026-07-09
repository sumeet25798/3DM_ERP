import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { materialConsumption } from "../../../data/bomData";

export default function MaterialConsumption() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Material Consumption
        </h2>

        <p className="text-gray-500 text-sm">
          Monthly material utilization
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={materialConsumption}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="consumption"
            stroke="#991B1B"
            fill="#FEE2E2"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>

  );
}