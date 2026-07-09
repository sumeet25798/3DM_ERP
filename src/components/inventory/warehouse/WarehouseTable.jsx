import {
  Eye,
  Pencil,
  Trash2,
  Warehouse,
} from "lucide-react";
// import { warehouses as defaultWarehouses } from "../../../data/inventoryData";
import warehouses from "../../../data/inventory/warehouses";
export default function WarehouseTable({
  warehouses: warehouseList = warehouses,
}) {

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Warehouse List
          </h2>

          <p className="text-gray-500 text-sm">
            Manage warehouses and monitor stock capacity
          </p>

        </div>

        <button className="text-red-700 font-semibold">
          View All
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-gray-100">

              <th className="p-3 text-left">
                Warehouse
              </th>

              <th className="p-3 text-left">
                Manager
              </th>

              <th className="p-3 text-left">
                Location
              </th>

              <th className="p-3 text-center">
                Capacity
              </th>

              <th className="p-3 text-center">
                Occupied
              </th>

              <th className="p-3 text-center">
                Available
              </th>

              <th className="p-3 text-center">
                Stock Summary
              </th>

              <th className="p-3 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {warehouses.map((warehouse) => {

              const available =
                warehouse.capacity - warehouse.occupied;

              return (

                <tr
                  key={warehouse.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">

                    <div className="flex items-center gap-3">

                      <Warehouse
                        size={22}
                        className="text-red-700"
                      />

                      <span className="font-semibold">

                        {warehouse.name}

                      </span>

                    </div>

                  </td>

                  <td className="p-3">

                    {warehouse.manager}

                  </td>

                  <td className="p-3">

                    {warehouse.location}

                  </td>

                  <td className="p-3 text-center">

                    {warehouse.capacity}

                  </td>

                  <td className="p-3 text-center">

                    {warehouse.occupied}

                  </td>

                  <td className="p-3 text-center font-semibold text-green-700">

                    {available}

                  </td>

                  <td className="p-3">

                    <div className="w-full bg-gray-200 rounded-full h-2">

                      <div
                        className="bg-red-700 h-2 rounded-full"
                        style={{
                          width: `${
                            (warehouse.occupied /
                              warehouse.capacity) *
                            100
                          }%`,
                        }}
                      />

                    </div>

                  </td>

                  <td className="p-3">

                    <div className="flex justify-center gap-3">

                      <Eye
                        size={18}
                        className="cursor-pointer text-blue-600 hover:scale-110"
                      />

                      <Pencil
                        size={18}
                        className="cursor-pointer text-green-600 hover:scale-110"
                      />

                      <Trash2
                        size={18}
                        className="cursor-pointer text-red-600 hover:scale-110"
                      />

                    </div>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </div>
  );
}