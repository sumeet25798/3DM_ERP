import { ArrowRightLeft } from "lucide-react";

export default function TransferDetails() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <ArrowRightLeft
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Transfer Details
          </h2>

          <p className="text-gray-500 text-sm">
            Specify the inventory items to transfer between warehouses.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Item Code */}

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

        {/* Item Name */}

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

        {/* Available Quantity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Available Quantity
          </label>

          <input
            type="number"
            readOnly
            placeholder="Auto Fetch"
            className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
          />

        </div>

        {/* Transfer Quantity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Transfer Quantity
          </label>

          <input
            type="number"
            placeholder="Enter Quantity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Source Bin */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Source Bin
          </label>

          <input
            type="text"
            placeholder="Source Bin"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Destination Bin */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Destination Bin
          </label>

          <input
            type="text"
            placeholder="Destination Bin"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Batch Number */}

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

        {/* Serial Number */}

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

        {/* Remarks */}

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Remarks
          </label>

          <textarea
            rows={4}
            placeholder="Enter transfer remarks..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}