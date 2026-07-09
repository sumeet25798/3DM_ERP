import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// import { inventoryChart } from "../../../data/inventoryData";

export default function InventoryValueChart({ items }) {
  const currentValue = items.reduce(
  (sum, item) => sum + item.stock * item.price,
  0
);

const inventoryChart = [
  { month: "Jan", value: Math.round(currentValue * 0.65) },
  { month: "Feb", value: Math.round(currentValue * 0.70) },
  { month: "Mar", value: Math.round(currentValue * 0.76) },
  { month: "Apr", value: Math.round(currentValue * 0.82) },
  { month: "May", value: Math.round(currentValue * 0.88) },
  { month: "Jun", value: Math.round(currentValue * 0.94) },
  { month: "Jul", value: currentValue },
];

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Inventory Value
        </h2>

        <p className="text-gray-500 text-sm">
          Monthly inventory valuation (₹ Lakhs)
        </p>

      </div>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={inventoryChart}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
            />

            <YAxis />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#991B1B"
              fill="#FEE2E2"
              strokeWidth={3}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}