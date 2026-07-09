export default function StatusBadge({ status = "" }) {
  const statusStyles = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-gray-200 text-gray-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-blue-100 text-blue-700",
    Rejected: "bg-red-100 text-red-700",
    Completed: "bg-green-100 text-green-700",
    Processing: "bg-purple-100 text-purple-700",
    Cancelled: "bg-red-100 text-red-700",
    Draft: "bg-slate-100 text-slate-700",
    Critical: "bg-red-100 text-red-700",
    Warning: "bg-orange-100 text-orange-700",
    Normal: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-semibold ${
        statusStyles[status] ||
        "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}