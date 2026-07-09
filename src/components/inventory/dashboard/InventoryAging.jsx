import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { inventoryAging } from "../../../data/inventoryData";

export default function InventoryAging() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Inventory Aging
        </h2>

        <p className="text-gray-500 text-sm">
          Inventory distribution by storage duration
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart data={inventoryAging}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="period" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#2563eb"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}