import { Package } from "lucide-react";

export default function ItemDetails() {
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
            Item Details
          </h2>

          <p className="text-gray-500 text-sm">
            Select inventory items received.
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

        {/* Category */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Category
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select Category</option>
            <option>Raw Material</option>
            <option>Finished Goods</option>
            <option>Consumables</option>
            <option>Spare Parts</option>

          </select>

        </div>

        {/* Unit */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Unit
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select Unit</option>
            <option>Nos</option>
            <option>Kg</option>
            <option>Liter</option>
            <option>Meter</option>

          </select>

        </div>

        {/* Quantity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Quantity
          </label>

          <input
            type="number"
            placeholder="Quantity"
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

        {/* Storage Bin */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Storage Bin
          </label>

          <input
            type="text"
            placeholder="Rack / Shelf / Bin"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}