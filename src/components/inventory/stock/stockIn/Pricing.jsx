import { IndianRupee } from "lucide-react";

export default function Pricing() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <IndianRupee
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Pricing Details
          </h2>

          <p className="text-gray-500 text-sm">
            Enter purchase and taxation details.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Purchase Price
          </label>

          <input
            type="number"
            placeholder="₹ 0.00"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            GST %
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select GST</option>
            <option>0%</option>
            <option>5%</option>
            <option>12%</option>
            <option>18%</option>
            <option>28%</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Discount %
          </label>

          <input
            type="number"
            placeholder="0"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Total Cost
          </label>

          <input
            type="text"
            placeholder="Auto Calculate"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
          />

        </div>

      </div>

    </div>
  );
}