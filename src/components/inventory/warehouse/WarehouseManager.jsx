import { UserCog } from "lucide-react";

export default function WarehouseManager() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <UserCog
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Warehouse Manager
          </h2>

          <p className="text-gray-500 text-sm">
            Assign warehouse manager and contact information.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Manager Name */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Manager Name
          </label>

          <input
            type="text"
            placeholder="Enter Manager Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Employee ID */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Employee ID
          </label>

          <input
            type="text"
            placeholder="EMP001"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Department */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Department
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Select Department</option>
            <option>Stores</option>
            <option>Production</option>
            <option>Logistics</option>
            <option>Operations</option>
          </select>

        </div>

        {/* Contact Number */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Contact Number
          </label>

          <input
            type="tel"
            placeholder="+91 9876543210"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Email */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="manager@company.com"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Shift */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Shift
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Select Shift</option>
            <option>Morning</option>
            <option>Evening</option>
            <option>Night</option>
            <option>General</option>
          </select>

        </div>

      </div>

    </div>
  );
}