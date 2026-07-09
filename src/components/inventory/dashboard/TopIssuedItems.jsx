import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { topIssuedItems } from "../../../data/inventoryData";

export default function TopIssuedItems() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Top Issued Items
        </h2>

        <p className="text-gray-500 text-sm">
          Most issued inventory items
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart
          data={topIssuedItems}
          layout="vertical"
        >

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis type="number" />

          <YAxis
            type="category"
            dataKey="item"
            width={110}
          />

          <Tooltip />

          <Bar
            dataKey="quantity"
            fill="#dc2626"
            radius={[0, 6, 6, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}