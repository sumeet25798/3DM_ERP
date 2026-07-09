import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

// import { categoryWiseStock } from "../../../data/inventoryData";

const COLORS = [
  "#dc2626",
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#7c3aed",
];

export default function CategoryWiseStock({
  items,
}) {
  const categoryMap = {};

items.forEach((item) => {

  if (categoryMap[item.category]) {

    categoryMap[item.category] += item.stock;

  } else {

    categoryMap[item.category] = item.stock;

  }

});

const categoryWiseStock = Object.entries(categoryMap).map(
  ([category, stock]) => ({
    category,
    stock,
  })
);

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Category Wise Stock
        </h2>

        <p className="text-gray-500 text-sm">
          Inventory distribution by category
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <PieChart>

          <Pie
            data={categoryWiseStock}
            dataKey="stock"
            nameKey="category"
            outerRadius={100}
            label
          >

            {categoryWiseStock.map((entry, index) => (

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