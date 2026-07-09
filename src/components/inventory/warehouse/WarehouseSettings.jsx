import { Settings } from "lucide-react";

export default function WarehouseSettings() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Settings
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Warehouse Settings
          </h2>

          <p className="text-gray-500 text-sm">
            Configure warehouse permissions and operational settings.
          </p>

        </div>

      </div>

      {/* Settings */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Default Warehouse */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Default Warehouse
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>No</option>
            <option>Yes</option>

          </select>

        </div>

        {/* Status */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Status
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Active</option>
            <option>Inactive</option>

          </select>

        </div>

        {/* Security Level */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Security Level
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Restricted</option>

          </select>

        </div>

      </div>

      {/* Permissions */}

      <div className="mt-8">

        <h3 className="text-lg font-semibold mb-5">
          Warehouse Permissions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

            <input
              type="checkbox"
              className="w-5 h-5 accent-red-700"
            />

            <span>Allow Stock Transfer</span>

          </label>

          <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

            <input
              type="checkbox"
              className="w-5 h-5 accent-red-700"
            />

            <span>Allow Stock Issue</span>

          </label>

          <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

            <input
              type="checkbox"
              className="w-5 h-5 accent-red-700"
            />

            <span>Allow Material Return</span>

          </label>

          <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

            <input
              type="checkbox"
              className="w-5 h-5 accent-red-700"
            />

            <span>Allow GRN</span>

          </label>

          <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

            <input
              type="checkbox"
              className="w-5 h-5 accent-red-700"
            />

            <span>Require Approval</span>

          </label>

          <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

            <input
              type="checkbox"
              className="w-5 h-5 accent-red-700"
            />

            <span>Allow Inventory Counting</span>

          </label>

        </div>

      </div>

    </div>
  );
}