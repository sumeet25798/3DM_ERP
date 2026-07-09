import { Boxes } from "lucide-react";

export default function Classification({
  formData,
  handleChange,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Boxes className="text-red-700" size={24} />

        <div>
          <h2 className="text-xl font-bold">
            Classification
          </h2>

          <p className="text-gray-500 text-sm">
            Define category and classification details.
          </p>
        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Category */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Item Category
          </label>

          <select
  name="category"
  value={formData.category}
  onChange={handleChange}
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
>

            <option>Select Category</option>

            <option>Raw Material</option>

            <option>Finished Goods</option>

            <option>Consumables</option>

            <option>Spare Parts</option>

            <option>Electrical</option>

            <option>Electronics</option>

            <option>Machine Parts</option>

            <option>Tools</option>

          </select>

        </div>

        {/* Sub Category */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Sub Category
          </label>

 <input
  type="text"
  name="subCategory"
  value={formData.subCategory}
  onChange={handleChange}
  placeholder="Enter Sub Category"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
  />

        </div>

        {/* Brand */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Brand
          </label>

<input
  type="text"
  name="brand"
  value={formData.brand}
  onChange={handleChange}
    placeholder="Enter Brand"
    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
    />

        </div>

        {/* Manufacturer */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Manufacturer
          </label>

<input
  type="text"
  name="manufacturer"
  value={formData.manufacturer}
  onChange={handleChange}
    placeholder="Enter Manufacturer"
    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
    />

        </div>

        {/* Unit */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Unit
          </label>

          <select
  name="unit"
  value={formData.unit}
  onChange={handleChange}
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
>

            <option>Select Unit</option>

            <option>Nos</option>

            <option>Kg</option>

            <option>Gram</option>

            <option>Meter</option>

            <option>Liter</option>

            <option>Box</option>

            <option>Set</option>

          </select>

        </div>

        {/* Item Type */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Item Type
          </label>

          <select
  name="itemType"
  value={formData.itemType}
  onChange={handleChange}
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
>

            <option>Select Type</option>

            <option>Stock Item</option>

            <option>Service Item</option>

            <option>Asset</option>

            <option>Raw Material</option>

            <option>Semi Finished</option>

            <option>Finished Goods</option>

            <option>Consumable</option>

            <option>Spare Part</option>

            <option>Vehicle Component</option>

          </select>

        </div>

      </div>

    </div>
  );
}