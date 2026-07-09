import { BadgeCheck } from "lucide-react";

export default function Approval() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <BadgeCheck
          size={24}
          className="text-red-700"
        />

        <div>

          <h2 className="text-xl font-bold">
            Approval Details
          </h2>

          <p className="text-gray-500 text-sm">
            Verify returned materials before adding them back to inventory.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Returned By
          </label>

          <input
            type="text"
            placeholder="Employee Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Received By
          </label>

          <input
            type="text"
            placeholder="Store Manager"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Status
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Approval Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-2"
          />

        </div>

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Remarks
          </label>

          <textarea
            rows={4}
            placeholder="Approval remarks..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}