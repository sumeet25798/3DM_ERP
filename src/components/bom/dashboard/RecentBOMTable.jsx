import { Eye, Pencil, Trash2 } from "lucide-react";

import { recentBOMs } from "../../../data/bomData";

export default function RecentBOMTable() {

  const statusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Recent BOMs
          </h2>

          <p className="text-gray-500 text-sm">
            Latest bill of materials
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

              <th className="p-3 text-left">
                BOM No.
              </th>

              <th className="p-3 text-left">
                Product
              </th>

              <th className="p-3 text-center">
                Revision
              </th>

              <th className="p-3 text-center">
                Status
              </th>

              <th className="p-3 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {recentBOMs.map((bom) => (

              <tr
                key={bom.code}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="p-3 font-semibold">

                  {bom.code}

                </td>

                <td className="p-3">

                  {bom.product}

                </td>

                <td className="p-3 text-center">

                  {bom.revision}

                </td>

                <td className="p-3 text-center">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                      bom.status
                    )}`}
                  >

                    {bom.status}

                  </span>

                </td>

                <td className="p-3">

                  <div className="flex justify-center gap-3">

                    <Eye
                      size={18}
                      className="text-blue-600 cursor-pointer"
                    />

                    <Pencil
                      size={18}
                      className="text-green-600 cursor-pointer"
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

    </div>
  );
}