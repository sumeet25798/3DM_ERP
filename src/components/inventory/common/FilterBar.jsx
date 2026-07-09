import { Filter } from "lucide-react";

export default function FilterBar({
  filters = [],
  values = {},
  onChange,
}) {
  return (
    <div className="bg-white border rounded-2xl shadow-sm p-5">

      {/* Header */}

      <div className="flex items-center gap-2 mb-5">

        <Filter
          size={20}
          className="text-red-700"
        />

        <h3 className="text-lg font-semibold">
          Filters
        </h3>

      </div>

      {/* Filters */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {filters.map((filter) => (

          <div key={filter.name}>

            <label className="block text-sm font-medium mb-2">
              {filter.label}
            </label>

            <select
              name={filter.name}
              value={values[filter.name] || ""}
              onChange={onChange}
              className="w-full border rounded-xl px-4 py-2
                         focus:ring-2
                         focus:ring-red-700
                         outline-none"
            >

              <option value="">
                All
              </option>

              {filter.options.map((option) => (

                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>

              ))}

            </select>

          </div>

        ))}

      </div>

    </div>
  );
}