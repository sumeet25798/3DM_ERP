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

const returnData = [
  {
    id: 1,
    returnNo: "MRTN-001",
    date: "24-07-2026",
    department: "Production",
    returnedBy: "Rahul Sharma",
    quantity: 35,
    status: "Approved",
  },
  {
    id: 2,
    returnNo: "MRTN-002",
    date: "25-07-2026",
    department: "Maintenance",
    returnedBy: "Amit Patil",
    quantity: 18,
    status: "Pending",
  },
];

export default function MaterialReturnTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Material Returns
          </h2>

          <p className="text-gray-500 text-sm">
            Manage all returned inventory materials.
          </p>

        </div>

        <button
          onClick={() => navigate("/inventory/material-return/add")}
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New Return

        </button>

      </div>

      <div className="mb-6">

        <SearchBar
          placeholder="Search Material Return..."
        />

      </div>

      {returnData.length === 0 ? (

        <EmptyState
          title="No Material Returns"
          description="Create your first material return."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">
                  Return No.
                </th>

                <th>Date</th>

                <th>Department</th>

                <th>Returned By</th>

                <th>Quantity</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {returnData.map((row) => (

                <tr
                  key={row.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {row.returnNo}
                  </td>

                  <td>{row.date}</td>

                  <td>{row.department}</td>

                  <td>{row.returnedBy}</td>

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