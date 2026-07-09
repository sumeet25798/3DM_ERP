import { Package } from "lucide-react";

export default function CountDetails() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <Package
          size={24}
          className="text-red-700"
        />

        <div>

          <h2 className="text-xl font-bold">
            Count Details
          </h2>

          <p className="text-gray-500 text-sm">
            Compare system quantity with physical quantity.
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
            System Quantity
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
            Physical Quantity
          </label>

          <input
            type="number"
            placeholder="Enter Quantity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Variance
          </label>

          <input
            type="number"
            readOnly
            placeholder="Auto Calculated"
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
          />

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
            Bin Location
          </label>

          <input
            type="text"
            placeholder="Rack / Bin"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Adjustment Required
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Yes</option>
            <option>No</option>

          </select>

        </div>

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Remarks
          </label>

          <textarea
            rows={4}
            placeholder="Enter counting remarks..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>

  );

}