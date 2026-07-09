import { ClipboardList } from "lucide-react";

export default function BasicInformation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <ClipboardList
          size={24}
          className="text-red-700"
        />

        <div>

          <h2 className="text-xl font-bold">
            Basic Information
          </h2>

          <p className="text-gray-500 text-sm">
            Enter inventory counting details.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Count Number
          </label>

          <input
            type="text"
            value="AUTO GENERATED"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Count Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Warehouse
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Select Warehouse</option>
            <option>Pune Plant</option>
            <option>Nighoje Plant</option>
            <option>Khed Plant</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Counted By
          </label>

          <input
            type="text"
            placeholder="Employee Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Count Type
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Full Count</option>
            <option>Cycle Count</option>
            <option>Random Count</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Status
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Draft</option>
            <option>Completed</option>

          </select>

        </div>

      </div>

    </div>
  );
}