import { Eye, Pencil, Trash2 } from "lucide-react";
import { todayInspection } from "../../../data/qualityData";

export default function TodayInspectionTable() {

  const statusColor = (status) => {

    switch (status) {

      case "Passed":
        return "bg-green-100 text-green-700";

      case "Failed":
        return "bg-red-100 text-red-700";

      case "Hold":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";

    }

  };

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">

            Today's Inspections

          </h2>

          <p className="text-gray-500 text-sm">

            Latest inspection records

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

              <th className="p-3 text-left">Inspection</th>

              <th className="p-3 text-left">Product</th>

              <th className="p-3 text-left">Inspector</th>

              <th className="p-3 text-center">Result</th>

              <th className="p-3 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {todayInspection.map((item)=>(

              <tr
                key={item.no}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="p-3 font-semibold">

                  {item.no}

                </td>

                <td className="p-3">

                  {item.product}

                </td>

                <td className="p-3">

                  {item.inspector}

                </td>

                <td className="p-3 text-center">

                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(item.status)}`}>

                    {item.status}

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