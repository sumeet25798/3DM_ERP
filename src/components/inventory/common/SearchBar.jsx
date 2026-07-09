import { Search } from "lucide-react";

export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Search...",
}) {
  return (
    <div className="relative w-full">

      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-11 pr-4 py-3 border rounded-xl bg-white shadow-sm
                   focus:outline-none
                   focus:ring-2
                   focus:ring-red-700
                   focus:border-red-700
                   transition"
      />

    </div>
  );
}