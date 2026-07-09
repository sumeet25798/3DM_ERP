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
            Enter stock issue details.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Stock Out Number */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Stock Out Number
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

        {/* Issue Type */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Issue Type
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">
            <option>Select Issue Type</option>
            <option>Production</option>
            <option>Sales</option>
            <option>Maintenance</option>
            <option>Sample</option>
            <option>Scrap</option>
            <option>Internal Use</option>
          </select>

        </div>

        {/* Issued To */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Issued To
          </label>

          <input
            type="text"
            placeholder="Employee / Customer"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Department */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Department
          </label>

          <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none">
            <option>Select Department</option>
            <option>Production</option>
            <option>Maintenance</option>
            <option>Quality</option>
            <option>Stores</option>
            <option>R&D</option>
          </select>

        </div>

      </div>

    </div>
  );
}