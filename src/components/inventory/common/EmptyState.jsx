import { PackageSearch } from "lucide-react";

export default function EmptyState({
  title = "No Data Found",
  description = "There are no records available.",
}) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm py-16 px-8">

      <div className="flex flex-col items-center text-center">

        <PackageSearch
          size={70}
          className="text-red-700 mb-5"
        />

        <h2 className="text-2xl font-bold">
          {title}
        </h2>

        <p className="text-gray-500 mt-3 max-w-md">
          {description}
        </p>

      </div>

    </div>
  );
}