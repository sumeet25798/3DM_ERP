import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { bomByProduct } from "../../../data/bomData";

export default function BOMByProduct() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          BOM by Product
        </h2>

        <p className="text-gray-500 text-sm">
          Product-wise BOM distribution
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart data={bomByProduct}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="product" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="bom"
            fill="#991B1B"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}