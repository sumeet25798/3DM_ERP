import { Activity } from "lucide-react";
import { recentActivities } from "../../data/crmData";

export default function RecentActivities() {
  return (
    <div className="bg-white rounded-2xl shadow-md border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Recent Activities
          </h2>

          <p className="text-gray-500 text-sm">
            Latest CRM operations
          </p>

        </div>

        <Activity className="text-red-700" size={24} />

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b bg-gray-50">

              <th className="text-left p-3 font-semibold">Activity</th>
              <th className="text-left p-3 font-semibold">Employee</th>
              <th className="text-left p-3 font-semibold">Company</th>
              <th className="text-left p-3 font-semibold">Time</th>
              <th className="text-left p-3 font-semibold">Status</th>

            </tr>

          </thead>

          <tbody>

            {recentActivities.map((item, index) => (

              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="p-3 font-medium">
                  {item.activity}
                </td>

                <td className="p-3">
                  {item.user}
                </td>

                <td className="p-3">
                  {item.company}
                </td>

                <td className="p-3 text-gray-500">
                  {item.time}
                </td>

                <td className="p-3">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                    ${
                      item.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Upcoming"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}