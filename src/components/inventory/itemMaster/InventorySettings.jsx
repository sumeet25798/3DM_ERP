import { PackageCheck } from "lucide-react";

export default function InventorySettings({
  formData,
  handleChange,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <PackageCheck className="text-red-700" size={24} />

        <div>
          <h2 className="text-xl font-bold">
            Inventory Settings
          </h2>

          <p className="text-gray-500 text-sm">
            Configure stock levels and inventory control settings.
          </p>
        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Minimum Stock */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Minimum Stock
          </label>

         <input
  type="number"
  name="minStock"
  value={formData.minStock}
  onChange={handleChange}
  placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Maximum Stock */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Maximum Stock
          </label>

 <input
  type="number"
  name="maxStock"
  value={formData.maxStock}
  onChange={handleChange}
  placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Reorder Level */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Reorder Level
          </label>

<input
  type="number"
  name="reorderLevel"
  value={formData.reorderLevel}
  onChange={handleChange}
  placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Lead Time */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Lead Time (Days)
          </label>

 <input
  type="number"
  name="leadTime"
  value={formData.leadTime}
  onChange={handleChange}
  placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Shelf Life */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Shelf Life (Days)
          </label>

<input
  type="number"
  name="shelfLife"
  value={formData.shelfLife}
  onChange={handleChange}
  placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Opening Stock */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Opening Stock
          </label>

         <input
  type="number"
  name="openingStock"
  value={formData.openingStock}
  onChange={handleChange}
  placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Opening Value */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Opening Value (₹)
          </label>

          <input
            type="number"
            name="openingValue"
            value={formData.openingValue}
            onChange={handleChange}
            placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Status */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Active</option>
            <option>Inactive</option>
            <option>Blocked</option>
          </select>

        </div>

      </div>

    </div>
  );
}