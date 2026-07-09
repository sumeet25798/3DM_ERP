import { Package } from "lucide-react";

export default function ItemInformation({
  formData,
  handleChange,
}) {
    
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">
        <Package className="text-red-700" size={24} />
        <div>
          <h2 className="text-xl font-bold">
            Item Information
          </h2>
          <p className="text-gray-500 text-sm">
            Basic details of the inventory item.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Item Code */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Item Code
          </label>

<input
  type="text"
  name="itemCode"
  value={formData.itemCode}
  readOnly
  className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
/>
        </div>

        {/* Item Name */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Item Name
          </label>

<input
  type="text"
  name="itemName"
  value={formData.itemName}
  onChange={handleChange}
  placeholder="Enter Item Name"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
/>
        </div>

        {/* Short Name */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Short Name
          </label>

<input
  type="text"
  name="shortName"
  value={formData.shortName}
  onChange={handleChange}
  placeholder="Enter Short Name"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
/>
        </div>

        {/* Description */}

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">
            Description
          </label>

 <textarea
  rows={4}
  name="description"
  value={formData.description}
  onChange={handleChange}
  placeholder="Enter Item Description"
  className="w-full border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-700 outline-none"
/>
        </div>

      </div>

    </div>
  );
}