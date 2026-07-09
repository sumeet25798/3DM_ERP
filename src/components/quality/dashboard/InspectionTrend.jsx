import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { inspectionTrend } from "../../../data/qualityData";

export default function InspectionTrend() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">

          Inspection Trend

        </h2>

        <p className="text-gray-500 text-sm">

          Monthly inspection trend

        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={inspectionTrend}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="month"/>

          <YAxis/>

          <Tooltip/>

          <Area
            type="monotone"
            dataKey="inspections"
            stroke="#991B1B"
            fill="#FEE2E2"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>

  );

}