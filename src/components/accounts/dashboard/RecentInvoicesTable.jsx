import { Eye, Pencil, Trash2 } from "lucide-react";
import { recentInvoices } from "../../../data/accountsData";

export default function RecentInvoicesTable() {

  const statusColor = (status) => {

    switch (status) {

      case "Paid":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Overdue":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";

    }

  };

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">

            Recent Sales Invoices

          </h2>

          <p className="text-gray-500 text-sm">

            Latest customer invoices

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
                Invoice
              </th>

              <th className="p-3 text-left">
                Customer
              </th>

              <th className="p-3 text-center">
                Amount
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

            {recentInvoices.map((invoice)=>(

              <tr
                key={invoice.invoice}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="p-3 font-semibold">

                  {invoice.invoice}

                </td>

                <td className="p-3">

                  {invoice.customer}

                </td>

                <td className="p-3 text-center">

                  {invoice.amount}

                </td>

                <td className="p-3 text-center">

                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(invoice.status)}`}>

                    {invoice.status}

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