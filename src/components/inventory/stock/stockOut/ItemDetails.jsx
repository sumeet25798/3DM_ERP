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
            Select the inventory items to be issued.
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
            placeholder="Enter Item Code"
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
            placeholder="Enter Item Name"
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
            <option>Tools</option>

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
            <option>Gram</option>
            <option>Liter</option>
            <option>Meter</option>
            <option>Box</option>

          </select>

        </div>

        {/* Quantity */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Quantity
          </label>

          <input
            type="number"
            placeholder="Enter Quantity"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Available Stock */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Available Stock
          </label>

          <input
            type="number"
            placeholder="Auto Fetch"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
          />

        </div>

        {/* Batch Number */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Batch Number
          </label>

          <input
            type="text"
            placeholder="Enter Batch Number"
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
            placeholder="Enter Serial Number"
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

        {/* Destination */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Destination
          </label>

          <input
            type="text"
            placeholder="Production / Customer / Site"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Required Date */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Required Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Priority */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Priority
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Normal</option>
            <option>High</option>
            <option>Urgent</option>

          </select>

        </div>

      </div>

    </div>
  );
}