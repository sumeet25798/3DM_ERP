import { Search, Plus } from "lucide-react";

export default function ItemFilters({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  status,
  setStatus,
  onAddItem,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-5">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">

        {/* Search */}

        <div className="relative lg:col-span-2">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search Item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Category */}

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Categories</option>
          <option>Raw Material</option>
          <option>Electrical</option>
          <option>Consumables</option>
          <option>Spare Parts</option>
        </select>

        {/* Brand */}

        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Brands</option>
          <option>Tata Steel</option>
          <option>SKF</option>
          <option>Bosch</option>
          <option>3D Magic</option>
        </select>

        {/* Status */}

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg px-3 py-2 margin"
        >
          <option value="">All Status</option>
          <option>Active</option>
          <option>Low Stock</option>
          <option>Out of Stock</option>
        </select>

      </div>

      <div className="flex justify-end mt-5 ">



      </div>

    </div>
  );
}