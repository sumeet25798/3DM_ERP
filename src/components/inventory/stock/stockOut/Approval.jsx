import { BadgeCheck } from "lucide-react";

export default function Approval() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <BadgeCheck
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Approval Details
          </h2>

          <p className="text-gray-500 text-sm">
            Enter approval and issue information.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Issued By */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Issued By
          </label>

          <input
            type="text"
            placeholder="Employee Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Approved By */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Approved By
          </label>

          <input
            type="text"
            placeholder="Manager Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Status */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Status
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>

        </div>

        {/* Issue Reference */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Issue Reference
          </label>

          <input
            type="text"
            placeholder="Reference Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Purpose */}

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Purpose of Issue
          </label>

          <textarea
            rows={3}
            placeholder="Enter purpose of issuing the material..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Remarks */}

        <div className="lg:col-span-4">

          <label className="block text-sm font-medium mb-2">
            Remarks
          </label>

          <textarea
            rows={4}
            placeholder="Additional remarks..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}