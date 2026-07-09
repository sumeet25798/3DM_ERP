import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

// import { warehouseWiseStock } from "../../../data/inventoryData";

const COLORS = [
  "#dc2626",
  "#2563eb",
  "#16a34a",
  "#f59e0b",
];

export default function WarehouseWiseStock({
  warehouses,
}) {
  const warehouseWiseStock = warehouses.map((warehouse) => ({
  warehouse: warehouse.name,
  stock: warehouse.occupied,
}));

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Warehouse Wise Stock
        </h2>

        <p className="text-gray-500 text-sm">
          Inventory distribution across warehouses
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <PieChart>

          <Pie
            data={warehouseWiseStock}
            dataKey="stock"
            nameKey="warehouse"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >

            {warehouseWiseStock.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}