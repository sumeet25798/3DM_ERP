import { ClipboardList } from "lucide-react";

export default function BasicInformation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <ClipboardList
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Basic Information
          </h2>

          <p className="text-gray-500 text-sm">
            Enter stock receipt details.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Stock In Number */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Stock In Number
          </label>

          <input
            type="text"
            value="AUTO GENERATED"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
          />

        </div>

        {/* Date */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Warehouse */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Warehouse
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">

            <option>Select Warehouse</option>
            <option>Pune Plant</option>
            <option>Nighoje Plant</option>
            <option>Khed Plant</option>
            <option>Prototype Store</option>

          </select>

        </div>

        {/* Vendor */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Vendor
          </label>

          <input
            type="text"
            placeholder="Vendor Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Purchase Order */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Purchase Order
          </label>

          <input
            type="text"
            placeholder="PO Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* GRN */}

        <div>

          <label className="block text-sm font-medium mb-2">
            GRN Number
          </label>

          <input
            type="text"
            placeholder="GRN Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}