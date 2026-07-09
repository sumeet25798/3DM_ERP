import { Plus, Eye, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import SearchBar from "../common/SearchBar";
import StatusBadge from "../common/StatusBadge";
import EmptyState from "../common/EmptyState";

const items = [
  {
    id: 1,
    code: "ITM001",
    name: "Bearing 6205",
    category: "Spare Parts",
    unit: "Nos",
    stock: 180,
    warehouse: "Pune Plant",
    status: "Active",
  },
  {
    id: 2,
    code: "ITM002",
    name: "Steel Rod",
    category: "Raw Material",
    unit: "Kg",
    stock: 520,
    warehouse: "Nighoje Plant",
    status: "Active",
  },
  {
    id: 3,
    code: "ITM003",
    name: "Cutting Tool",
    category: "Tools",
    unit: "Nos",
    stock: 18,
    warehouse: "Prototype Store",
    status: "Low Stock",
  },
];

export default function ItemMasterTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl border shadow p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Item Master
          </h2>

          <p className="text-gray-500 text-sm">
            Manage all inventory items.
          </p>

        </div>

        <button
          onClick={() => navigate("/inventory/add-item")}
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <Plus size={18} />
          Add Item
        </button>

      </div>

      {/* Search */}

      <div className="mb-6">

        <SearchBar placeholder="Search Item..." />

      </div>

      {/* Table */}

      {items.length === 0 ? (

        <EmptyState
          title="No Items Found"
          description="Click Add Item to create your first inventory item."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">Item Code</th>

                <th>Item Name</th>

                <th>Category</th>

                <th>Unit</th>

                <th>Stock</th>

                <th>Warehouse</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {items.map((item) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {item.code}
                  </td>

                  <td>{item.name}</td>

                  <td>{item.category}</td>

                  <td>{item.unit}</td>

                  <td>{item.stock}</td>

                  <td>{item.warehouse}</td>

                  <td>

                    <StatusBadge status={item.status} />

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button className="text-blue-600 hover:text-blue-800">

                        <Eye size={18} />

                      </button>

                      <button className="text-yellow-600 hover:text-yellow-700">

                        <Pencil size={18} />

                      </button>

                      <button className="text-red-600 hover:text-red-700">

                        <Trash2 size={18} />

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}