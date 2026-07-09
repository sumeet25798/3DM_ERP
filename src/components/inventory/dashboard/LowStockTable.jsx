import { Eye, Pencil, Trash2 } from "lucide-react";

export default function LowStockTable({ items }) {
  const lowStockItems = items.filter(
  (item) => item.stock <= item.reorderLevel
);

const statusColor = (item) => {

  if (item.stock === 0)
    return "bg-red-100 text-red-700";

  if (item.stock <= item.reorderLevel)
    return "bg-yellow-100 text-yellow-700";

  return "bg-green-100 text-green-700";

};

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Low Stock Items
          </h2>

          <p className="text-gray-500 text-sm">
            Monitor inventory requiring replenishment
          </p>

        </div>

        <button className="text-red-700 font-semibold">
          View All
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-gray-100">

              <th className="p-3 text-left">Item Code</th>

              <th className="p-3 text-left">Item Name</th>

              <th className="p-3 text-left">Warehouse</th>

              <th className="p-3 text-center">Available Qty</th>

              <th className="p-3 text-center">Reorder Level</th>

              <th className="p-3 text-center">Status</th>

              <th className="p-3 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {lowStockItems.map((item) => (

              <tr
                key={item.code}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="p-3 font-semibold">
                  {item.code}
                </td>

                <td className="p-3">
                  {item.name}
                </td>

                <td className="p-3">
                  {item.warehouse}
                </td>

                <td className="p-3 text-center font-semibold">
                  {item.stock}
                </td>

                <td className="p-3 text-center">
                  {item.reorderLevel}
                </td>

                <td className="p-3 text-center">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                      item
                    )}`}
                  >
                    {item.stock === 0
  ? "Out of Stock"
  : item.stock <= item.reorderLevel
  ? "Low Stock"
  : "Available"}
                  </span>

                </td>

                <td className="p-3">

                  <div className="flex justify-center gap-3">

                    <Eye
                      size={18}
                      className="cursor-pointer text-blue-600 hover:scale-110 transition"
                    />

                    <Pencil
                      size={18}
                      className="cursor-pointer text-green-600 hover:scale-110 transition"
                    />

                    <Trash2
                      size={18}
                      className="cursor-pointer text-red-600 hover:scale-110 transition"
                    />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}