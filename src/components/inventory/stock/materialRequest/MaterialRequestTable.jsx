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

const requestData = [
  {
    id: 1,
    requestNo: "MR-001",
    date: "18-07-2026",
    department: "Production",
    requestedBy: "Rahul Sharma",
    quantity: 150,
    status: "Approved",
  },
  {
    id: 2,
    requestNo: "MR-002",
    date: "19-07-2026",
    department: "Maintenance",
    requestedBy: "Priya Singh",
    quantity: 40,
    status: "Pending",
  },
];

export default function MaterialRequestTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Material Requests
          </h2>

          <p className="text-gray-500 text-sm">
            Manage all material requests.
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/inventory/material-request/add")
          }
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New Request

        </button>

      </div>

      {/* Search */}

      <div className="mb-6">

        <SearchBar
          placeholder="Search Material Request..."
        />

      </div>

      {/* Table */}

      {requestData.length === 0 ? (

        <EmptyState
          title="No Material Requests"
          description="Create your first material request."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">
                  Request No.
                </th>

                <th>Date</th>

                <th>Department</th>

                <th>Requested By</th>

                <th>Quantity</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {requestData.map((row) => (

                <tr
                  key={row.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {row.requestNo}
                  </td>

                  <td>{row.date}</td>

                  <td>{row.department}</td>

                  <td>{row.requestedBy}</td>

                  <td>{row.quantity}</td>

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