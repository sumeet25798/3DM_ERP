import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { complaintTrend } from "../../../data/qualityData";

export default function ComplaintTrend() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">

          Customer Complaint Trend

        </h2>

        <p className="text-gray-500 text-sm">

          Monthly customer complaints

        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <LineChart data={complaintTrend}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="month"/>

          <YAxis/>

          <Tooltip/>

          <Line
            type="monotone"
            dataKey="complaints"
            stroke="#991B1B"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}