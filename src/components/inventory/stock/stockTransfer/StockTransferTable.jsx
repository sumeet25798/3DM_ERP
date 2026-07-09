import { Plus, Eye, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import SearchBar from "../../common/SearchBar";
import StatusBadge from "../../common/StatusBadge";
import EmptyState from "../../common/EmptyState";

const transferData = [
  {
    id: 1,
    transferNo: "TRF-001",
    date: "08-07-2026",
    from: "Pune Plant",
    to: "Nighoje Plant",
    quantity: 120,
    status: "Approved",
  },
  {
    id: 2,
    transferNo: "TRF-002",
    date: "09-07-2026",
    from: "Khed Plant",
    to: "Pune Plant",
    quantity: 45,
    status: "Pending",
  },
];

export default function StockTransferTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Stock Transfer
          </h2>

          <p className="text-gray-500 text-sm">
            Transfer inventory between warehouses.
          </p>

        </div>

        <button
          onClick={() => navigate("/inventory/stock-transfer/add")}
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New Transfer

        </button>

      </div>

      {/* Search */}

      <div className="mb-6">

        <SearchBar
          placeholder="Search Transfer..."
        />

      </div>

      {/* Table */}

      {transferData.length === 0 ? (

        <EmptyState
          title="No Transfer Records"
          description="Create your first stock transfer."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">Transfer No</th>

                <th>Date</th>

                <th>From</th>

                <th>To</th>

                <th>Quantity</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {transferData.map((row) => (

                <tr
                  key={row.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {row.transferNo}
                  </td>

                  <td>{row.date}</td>

                  <td>{row.from}</td>

                  <td>{row.to}</td>

                  <td>{row.quantity}</td>

                  <td>

                    <StatusBadge
                      status={row.status}
                    />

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