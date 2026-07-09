import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { dailyProductionPlan } from "../../../data/productionPlanningData";

export default function DailyProductionPlan() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Daily Production Plan
        </h2>

        <p className="text-gray-500 text-sm">
          Daily production schedule
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={dailyProductionPlan}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="day"/>

          <YAxis/>

          <Tooltip/>

          <Area
            type="monotone"
            dataKey="plans"
            stroke="#991B1B"
            fill="#FEE2E2"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>

  );

}