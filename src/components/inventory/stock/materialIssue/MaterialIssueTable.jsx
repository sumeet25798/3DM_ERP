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

const issueData = [
  {
    id: 1,
    issueNo: "MI-001",
    date: "20-07-2026",
    department: "Production",
    issuedTo: "Rahul Sharma",
    quantity: 120,
    status: "Approved",
  },
  {
    id: 2,
    issueNo: "MI-002",
    date: "21-07-2026",
    department: "Maintenance",
    issuedTo: "Amit Patil",
    quantity: 35,
    status: "Pending",
  },
];

export default function MaterialIssueTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Material Issues
          </h2>

          <p className="text-gray-500 text-sm">
            Manage all issued materials.
          </p>

        </div>

        <button
          onClick={() => navigate("/inventory/material-issue/add")}
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New Issue

        </button>

      </div>

      <div className="mb-6">

        <SearchBar
          placeholder="Search Material Issue..."
        />

      </div>

      {issueData.length === 0 ? (

        <EmptyState
          title="No Material Issues"
          description="Create your first material issue."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">
                  Issue No.
                </th>

                <th>Date</th>

                <th>Department</th>

                <th>Issued To</th>

                <th>Quantity</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {issueData.map((row) => (

                <tr
                  key={row.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {row.issueNo}
                  </td>

                  <td>{row.date}</td>

                  <td>{row.department}</td>

                  <td>{row.issuedTo}</td>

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