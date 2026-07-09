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

const grnData = [
  {
    id: 1,
    grnNo: "GRN-001",
    date: "15-07-2026",
    supplier: "ABC Industries",
    warehouse: "Pune Plant",
    items: 12,
    status: "Approved",
  },
  {
    id: 2,
    grnNo: "GRN-002",
    date: "16-07-2026",
    supplier: "XYZ Engineering",
    warehouse: "Nighoje Plant",
    items: 8,
    status: "Pending",
  },
];

export default function GRNTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Goods Receipt Notes
          </h2>

          <p className="text-gray-500 text-sm">
            Manage all GRN records.
          </p>

        </div>

        <button
          onClick={() => navigate("/inventory/grn/add")}
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New GRN

        </button>

      </div>

      <div className="mb-6">

        <SearchBar
          placeholder="Search GRN..."
        />

      </div>

      {grnData.length === 0 ? (

        <EmptyState
          title="No GRN Records"
          description="Create your first Goods Receipt Note."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">GRN No.</th>
                <th>Date</th>
                <th>Supplier</th>
                <th>Warehouse</th>
                <th>Items</th>
                <th>Status</th>
                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {grnData.map((grn) => (

                <tr
                  key={grn.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {grn.grnNo}
                  </td>

                  <td>{grn.date}</td>

                  <td>{grn.supplier}</td>

                  <td>{grn.warehouse}</td>

                  <td>{grn.items}</td>

                  <td>

                    <StatusBadge
                      status={grn.status}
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