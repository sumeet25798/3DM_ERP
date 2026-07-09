import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { weeklyProductionPlan } from "../../../data/productionPlanningData";

export default function WeeklyProductionPlan() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Weekly Production Plan
        </h2>

        <p className="text-gray-500 text-sm">
          Weekly production quantity
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <LineChart data={weeklyProductionPlan}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="week"/>

          <YAxis/>

          <Tooltip/>

          <Line
            type="monotone"
            dataKey="quantity"
            stroke="#991B1B"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}