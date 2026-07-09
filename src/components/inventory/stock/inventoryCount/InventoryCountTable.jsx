import {
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import SearchBar from "../../common/SearchBar";
import StatusBadge from "../../common/StatusBadge";
import EmptyState from "../../common/EmptyState";

const countData = [
  {
    id: 1,
    countNo: "CNT-001",
    date: "28-07-2026",
    warehouse: "Pune Plant",
    countedBy: "Rahul Sharma",
    variance: "-5",
    status: "Approved",
  },
  {
    id: 2,
    countNo: "CNT-002",
    date: "29-07-2026",
    warehouse: "Nighoje Plant",
    countedBy: "Amit Patil",
    variance: "+2",
    status: "Pending",
  },
];

export default function InventoryCountTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Inventory Counts
          </h2>

          <p className="text-gray-500 text-sm">
            Manage physical inventory counting records.
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/inventory/inventory-count/add")
          }
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New Count

        </button>

      </div>

      <div className="mb-6">

        <SearchBar
          placeholder="Search Inventory Count..."
        />

      </div>

      {countData.length === 0 ? (

        <EmptyState
          title="No Inventory Counts"
          description="Create your first inventory count."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">Count No.</th>

                <th>Date</th>

                <th>Warehouse</th>

                <th>Counted By</th>

                <th>Variance</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {countData.map((row) => (

                <tr
                  key={row.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {row.countNo}
                  </td>

                  <td>{row.date}</td>

                  <td>{row.warehouse}</td>

                  <td>{row.countedBy}</td>

                  <td
                    className={`font-semibold ${
                      row.variance.startsWith("-")
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {row.variance}
                  </td>

                  <td>

                    <StatusBadge
                      status={row.status}
                    />

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <Eye
                        size={18}
                        className="text-blue-600 cursor-pointer"
                      />

                      <Pencil
                        size={18}
                        className="text-yellow-600 cursor-pointer"
                      />

                      <Trash2
                        size={18}
                        className="text-red-600 cursor-pointer"
                      />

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