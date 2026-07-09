import { ClipboardList } from "lucide-react";

export default function BasicInformation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <ClipboardList
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Basic Information
          </h2>

          <p className="text-gray-500 text-sm">
            Enter stock transfer details.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Transfer Number
          </label>

          <input
            type="text"
            value="AUTO GENERATED"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Transfer Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Transfer Type
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select Type</option>
            <option>Internal</option>
            <option>Inter Plant</option>
            <option>Emergency</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            From Warehouse
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select Warehouse</option>
            <option>Pune Plant</option>
            <option>Nighoje Plant</option>
            <option>Khed Plant</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            To Warehouse
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select Warehouse</option>
            <option>Pune Plant</option>
            <option>Nighoje Plant</option>
            <option>Khed Plant</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Requested By
          </label>

          <input
            type="text"
            placeholder="Employee Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}