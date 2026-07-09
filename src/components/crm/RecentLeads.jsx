import { Eye, Pencil, Trash2 } from "lucide-react";
// import { recentLeads } from "../../data/crmData";

export default function RecentLeads({ leads }) {

  const statusColor = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";

      case "Follow-up":
        return "bg-yellow-100 text-yellow-700";

      case "Qualified":
        return "bg-green-100 text-green-700";

      case "Quotation":
        return "bg-purple-100 text-purple-700";

      case "Negotiation":
        return "bg-orange-100 text-orange-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const priorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "text-red-600";

      case "Medium":
        return "text-orange-600";

      default:
        return "text-green-600";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Recent Leads
          </h2>

          <p className="text-gray-500 text-sm">
            Latest customer enquiries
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

              <th className="p-3 text-left">Lead ID</th>
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-left">Source</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-left">Assigned</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {leads.map((lead) => (

              <tr
                key={lead.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3 font-semibold">
                  {lead.id}
                </td>

                <td className="p-3">
                  {lead.company}
                </td>

                <td className="p-3">
                  {lead.contact}
                </td>

                <td className="p-3">
                  {lead.source}
                </td>

                <td className={`p-3 font-semibold ${priorityColor(lead.priority)}`}>
                  {lead.priority}
                </td>

                <td className="p-3">
                  {lead.assigned}
                </td>

                <td className="p-3">

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${statusColor(
                      lead.status
                    )}`}
                  >
                    {lead.status}
                  </span>

                </td>

                <td className="p-3">

                  <div className="flex justify-center gap-3">

                    <Eye
                      size={18}
                      className="cursor-pointer text-blue-600 hover:scale-110"
                    />

                    <Pencil
                      size={18}
                      className="cursor-pointer text-green-600 hover:scale-110"
                    />

                    <Trash2
                      size={18}
                      className="cursor-pointer text-red-600 hover:scale-110"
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