import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { revisionTrend } from "../../../data/bomData";

export default function RevisionTrend() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Revision Trend
        </h2>

        <p className="text-gray-500 text-sm">
          Monthly engineering revisions
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <LineChart data={revisionTrend}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revisions"
            stroke="#991B1B"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}