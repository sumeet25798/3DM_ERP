import { Gauge } from "lucide-react";

export default function WarehouseCapacity() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Gauge className="text-red-700" size={24} />

        <div>

          <h2 className="text-xl font-bold">
            Capacity Details
          </h2>

          <p className="text-gray-500 text-sm">
            Configure warehouse capacity and environmental details.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Maximum Capacity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Maximum Capacity
          </label>

          <input
            type="number"
            placeholder="Enter Capacity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Current Utilization */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Current Utilization (%)
          </label>

          <input
            type="number"
            placeholder="0 - 100"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Available Capacity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Available Capacity
          </label>

          <input
            type="number"
            placeholder="Available Capacity"
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
            readOnly
          />

        </div>

        {/* Temperature */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Temperature (°C)
          </label>

          <input
            type="number"
            placeholder="Enter Temperature"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Humidity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Humidity (%)
          </label>

          <input
            type="number"
            placeholder="Enter Humidity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Security Level */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Security Level
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Select Security</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Restricted</option>
          </select>

        </div>

      </div>

    </div>
  );
}