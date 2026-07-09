import { MapPin } from "lucide-react";

export default function WarehouseLocation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <MapPin className="text-red-700" size={24} />

        <div>

          <h2 className="text-xl font-bold">
            Warehouse Location
          </h2>

          <p className="text-gray-500 text-sm">
            Enter the warehouse address and geographical location.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Country */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Country
          </label>

          <select
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          >
            <option>Select Country</option>
            <option>India</option>
            <option>United States</option>
            <option>Germany</option>
            <option>Japan</option>
          </select>

        </div>

        {/* State */}

        <div>

          <label className="block text-sm font-medium mb-2">
            State
          </label>

          <input
            type="text"
            placeholder="Enter State"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* City */}

        <div>

          <label className="block text-sm font-medium mb-2">
            City
          </label>

          <input
            type="text"
            placeholder="Enter City"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Address */}

        <div className="lg:col-span-3">

          <label className="block text-sm font-medium mb-2">
            Address
          </label>

          <textarea
            rows={4}
            placeholder="Enter Complete Warehouse Address"
            className="w-full border rounded-lg px-4 py-3 resize-none focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Pincode */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Pincode
          </label>

          <input
            type="text"
            placeholder="Enter Pincode"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Latitude */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Latitude
          </label>

          <input
            type="text"
            placeholder="18.5204"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Longitude */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Longitude
          </label>

          <input
            type="text"
            placeholder="73.8567"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}