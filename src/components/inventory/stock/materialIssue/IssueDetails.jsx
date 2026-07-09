import { Package } from "lucide-react";

export default function IssueDetails() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <Package
          size={24}
          className="text-red-700"
        />

        <div>

          <h2 className="text-xl font-bold">
            Issue Details
          </h2>

          <p className="text-gray-500 text-sm">
            Specify the materials being issued.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Item Code
          </label>

          <input
            type="text"
            placeholder="Item Code"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Item Name
          </label>

          <input
            type="text"
            placeholder="Item Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Available Quantity
          </label>

          <input
            type="number"
            readOnly
            placeholder="Auto Fetch"
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Issue Quantity
          </label>

          <input
            type="number"
            placeholder="Quantity"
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

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Batch Number
          </label>

          <input
            type="text"
            placeholder="Batch Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Serial Number
          </label>

          <input
            type="text"
            placeholder="Serial Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Issue Type
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Production</option>
            <option>Maintenance</option>
            <option>Testing</option>

          </select>

        </div>

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Remarks
          </label>

          <textarea
            rows={4}
            placeholder="Issue remarks..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}