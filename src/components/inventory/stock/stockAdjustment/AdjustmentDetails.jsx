import { Package } from "lucide-react";

export default function AdjustmentDetails() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <Package
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Adjustment Details
          </h2>

          <p className="text-gray-500 text-sm">
            Update inventory quantities.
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
            Current Stock
          </label>

          <input
            type="number"
            placeholder="Auto Fetch"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Adjusted Quantity
          </label>

          <input
            type="number"
            placeholder="Enter Quantity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Reason for Adjustment
          </label>

          <textarea
            rows={4}
            placeholder="Explain the reason..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}