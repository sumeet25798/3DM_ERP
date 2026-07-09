import { Package } from "lucide-react";

export default function ReservationDetails() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Package
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Reservation Details
          </h2>

          <p className="text-gray-500 text-sm">
            Select inventory items to reserve.
          </p>

        </div>

      </div>

      {/* Form */}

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
            className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Reserved Quantity
          </label>

          <input
            type="number"
            placeholder="Enter Quantity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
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
            Customer / Project
          </label>

          <input
            type="text"
            placeholder="Customer or Project"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Reservation Reason
          </label>

          <input
            type="text"
            placeholder="Reason"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}