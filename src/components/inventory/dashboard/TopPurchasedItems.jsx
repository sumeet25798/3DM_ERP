import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { topPurchasedItems } from "../../../data/inventoryData";

export default function TopPurchasedItems() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Top Purchased Items
        </h2>

        <p className="text-gray-500 text-sm">
          Most purchased inventory items
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart
          data={topPurchasedItems}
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
            fill="#16a34a"
            radius={[0, 6, 6, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}