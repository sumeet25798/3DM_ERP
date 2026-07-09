import { IndianRupee } from "lucide-react";

export default function Pricing({
  formData,
  handleChange,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <IndianRupee className="text-red-700" size={24} />

        <div>
          <h2 className="text-xl font-bold">
            Pricing & Tax Details
          </h2>

          <p className="text-gray-500 text-sm">
            Configure pricing, taxation and costing information.
          </p>
        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Purchase Price */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Purchase Price (₹)
          </label>

<input
  type="number"
  name="purchasePrice"
  value={formData.purchasePrice}
  onChange={handleChange}
  placeholder="Enter Purchase Price"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />
        </div>

        {/* Selling Price */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Selling Price (₹)
          </label>

<input
  type="number"
  name="sellingPrice"
  value={formData.sellingPrice}
  onChange={handleChange}
  placeholder="Enter Selling Price"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />
        </div>

        {/* Standard Cost */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Standard Cost (₹)
          </label>

<input
  type="number"
  name="standardCost"
  value={formData.standardCost}
  onChange={handleChange}
  placeholder="Enter Standard Cost"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />
        </div>

        {/* GST */}

        <div>
          <label className="block text-sm font-medium mb-2">
            GST (%)
          </label>

          <select
            name="gst"
            value={formData.gst}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Select GST</option>
            <option>0%</option>
            <option>5%</option>
            <option>12%</option>
            <option>18%</option>
            <option>28%</option>
          </select>
        </div>

        {/* HSN Code */}

        <div>
          <label className="block text-sm font-medium mb-2">
            HSN Code
          </label>

<input
  type="text"
  name="hsnCode"
  value={formData.hsnCode}
  onChange={handleChange}
  placeholder="Enter HSN Code"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />
        </div>

      </div>

    </div>
  );
}