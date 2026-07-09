import { Ruler } from "lucide-react";

export default function Specifications({
  formData,
  handleChange,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Ruler className="text-red-700" size={24} />

        <div>
          <h2 className="text-xl font-bold">
            Specifications
          </h2>

          <p className="text-gray-500 text-sm">
            Physical and engineering specifications of the item.
          </p>
        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Drawing Number */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Drawing Number
          </label>

          <input
  type="text"
  name="drawingNumber"
  value={formData.drawingNumber}
  onChange={handleChange}
  placeholder="Enter Drawing Number"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Revision */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Revision
          </label>

          <input
  type="text"
  name="revision"
  value={formData.revision}
  onChange={handleChange}
  placeholder="Enter Revision"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Weight */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Weight (Kg)
          </label>

          <input
  type="number"
  name="weight"
  value={formData.weight}
  onChange={handleChange}
  placeholder="0.00"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Dimensions */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Dimensions
          </label>

          <input
  type="text"
  name="dimensions"
  value={formData.dimensions}
  onChange={handleChange}
  placeholder="L × W × H"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Color */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Color
          </label>

          <input
  type="text"
  name="color"
  value={formData.color}
  onChange={handleChange}
  placeholder="Enter Color"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Material */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Material
          </label>

          <input
  type="text"
  name="material"
  value={formData.material}
  onChange={handleChange}
  placeholder="Enter Material"
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}