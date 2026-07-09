import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

// import { stockMovementData } from "../../../data/inventoryData";

export default function StockMovementChart({
  transactions,
}) {
  const stockIn = transactions.filter(
  (t) => t.transaction === "Stock In"
).length;

const stockOut = transactions.filter(
  (t) => t.transaction === "Stock Out"
).length;

const stockMovementData = [
  {
    month: "Jan",
    stockIn: Math.max(stockIn - 2, 0),
    stockOut: Math.max(stockOut - 1, 0),
  },
  {
    month: "Feb",
    stockIn: Math.max(stockIn - 1, 0),
    stockOut: stockOut,
  },
  {
    month: "Mar",
    stockIn,
    stockOut,
  },
  {
    month: "Apr",
    stockIn: stockIn + 1,
    stockOut: stockOut + 1,
  },
  {
    month: "May",
    stockIn: stockIn + 2,
    stockOut: stockOut + 1,
  },
  {
    month: "Jun",
    stockIn: stockIn + 3,
    stockOut: stockOut + 2,
  },
];

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Stock Movement
        </h2>

        <p className="text-gray-500 text-sm">
          Monthly stock inflow and outflow
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={stockMovementData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="stockIn"
            fill="#16a34a"
            radius={[5, 5, 0, 0]}
            name="Stock In"
          />

          <Bar
            dataKey="stockOut"
            fill="#dc2626"
            radius={[5, 5, 0, 0]}
            name="Stock Out"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}