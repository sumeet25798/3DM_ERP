import {
  FileBarChart,
  Warehouse,
  AlertTriangle,
  Package,
} from "lucide-react";

const reports = [
  {
    title: "Inventory Report",
    icon: FileBarChart,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Warehouse Report",
    icon: Warehouse,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Low Stock Report",
    icon: AlertTriangle,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Stock Movement",
    icon: Package,
    color: "bg-red-100 text-red-700",
  },
];

export default function ReportCards() {

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {reports.map((report) => {

        const Icon = report.icon;

        return (

          <div
            key={report.title}
            className="bg-white rounded-2xl shadow border p-6 hover:shadow-lg transition cursor-pointer"
          >

            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${report.color}`}
            >

              <Icon size={28} />

            </div>

            <h3 className="font-bold text-lg mt-5">

              {report.title}

            </h3>

            <p className="text-gray-500 text-sm mt-2">

              Generate and export report.

            </p>

          </div>

        );

      })}

    </div>

  );

}