import { Warehouse } from "lucide-react";

export default function WarehouseInformation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Warehouse className="text-red-700" size={24} />

        <div>

          <h2 className="text-xl font-bold">
            Warehouse Information
          </h2>

          <p className="text-gray-500 text-sm">
            Enter the basic warehouse details.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Warehouse Code */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Warehouse Code
          </label>

          <input
            type="text"
            value="AUTO GENERATED"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
          />

        </div>

        {/* Warehouse Name */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Warehouse Name
          </label>

          <input
            type="text"
            placeholder="Enter Warehouse Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Warehouse Type */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Warehouse Type
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >

            <option>Select Type</option>

            <option>Raw Material Store</option>

            <option>Finished Goods</option>

            <option>Production Store</option>

            <option>Service Center</option>

            <option>Dealer Warehouse</option>

            <option>Virtual Warehouse</option>

          </select>

        </div>

        {/* Status */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Status
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >

            <option>Active</option>

            <option>Inactive</option>

          </select>

        </div>

      </div>

    </div>
  );
}