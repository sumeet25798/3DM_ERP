import {
  Download,
  Eye,
} from "lucide-react";

const reportData = [
  {
    id: 1,
    report: "Inventory Summary",
    generated: "30-07-2026",
    type: "PDF",
  },
  {
    id: 2,
    report: "Warehouse Report",
    generated: "30-07-2026",
    type: "Excel",
  },
  {
    id: 3,
    report: "Low Stock Report",
    generated: "29-07-2026",
    type: "PDF",
  },
];

export default function ReportTable() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">

        Generated Reports

      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="py-3 text-left">
                Report
              </th>

              <th className="text-left">
                Generated On
              </th>

              <th className="text-left">
                Format
              </th>

              <th className="text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {reportData.map((row) => (

              <tr
                key={row.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="py-4 font-medium">

                  {row.report}

                </td>

                <td>

                  {row.generated}

                </td>

                <td>

                  {row.type}

                </td>

                <td>

                  <div className="flex justify-center gap-4">

                    <Eye
                      size={18}
                      className="cursor-pointer text-blue-600"
                    />

                    <Download
                      size={18}
                      className="cursor-pointer text-green-600"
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