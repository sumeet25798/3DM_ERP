// import { warehouseOverview } from "../../../data/inventoryData";
import { Warehouse, MapPin, User } from "lucide-react";

export default function WarehouseOverview({
  warehouses,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Warehouse Overview</h2>
        <p className="text-gray-500 text-sm">
          Capacity utilization across warehouses
        </p>
      </div>

      {/* Warehouse Cards */}
      <div className="space-y-5">
        {warehouses.map((warehouse) => {
          const percentage = Math.round(
            (warehouse.occupied / warehouse.capacity) * 100
          );

          const available = warehouse.capacity - warehouse.occupied;

          const progressColor =
            percentage >= 80
              ? "bg-red-600"
              : percentage >= 60
              ? "bg-yellow-500"
              : "bg-green-600";

          return (
            <div
              key={warehouse.id}
              className="border rounded-xl p-5 hover:shadow-md transition duration-300"
            >
              {/* Top */}
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <Warehouse className="text-red-700" size={22} />
                    <h3 className="text-lg font-semibold">
                      {warehouse.name}
                    </h3>
                  </div>

                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      <span>{warehouse.manager}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{warehouse.location}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <h2 className="text-2xl font-bold text-red-700">
                    {percentage}%
                  </h2>
                  <p className="text-xs text-gray-500">
                    Utilized
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-5 text-center">
                <div>
                  <p className="text-xs text-gray-500">Capacity</p>
                  <p className="font-semibold">
                    {warehouse.capacity}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Occupied</p>
                  <p className="font-semibold">
                    {warehouse.occupied}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Available</p>
                  <p className="font-semibold text-green-600">
                    {available}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`${progressColor} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}