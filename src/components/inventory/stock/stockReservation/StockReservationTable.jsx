import {
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import SearchBar from "../../common/SearchBar";
import StatusBadge from "../../common/StatusBadge";
import EmptyState from "../../common/EmptyState";

const reservationData = [
  {
    id: 1,
    reservationNo: "RES-001",
    date: "12-07-2026",
    warehouse: "Pune Plant",
    reservedFor: "Sales Order",
    quantity: 50,
    status: "Approved",
  },
  {
    id: 2,
    reservationNo: "RES-002",
    date: "13-07-2026",
    warehouse: "Nighoje Plant",
    reservedFor: "Project",
    quantity: 120,
    status: "Pending",
  },
];

export default function StockReservationTable() {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Stock Reservations
          </h2>

          <p className="text-gray-500 text-sm">
            Manage reserved inventory.
          </p>

        </div>

        <button
          onClick={() => navigate("/inventory/stock-reservation/add")}
          className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Plus size={18} />

          New Reservation

        </button>

      </div>

      {/* Search */}

      <div className="mb-6">

        <SearchBar
          placeholder="Search Reservation..."
        />

      </div>

      {/* Table */}

      {reservationData.length === 0 ? (

        <EmptyState
          title="No Reservations Found"
          description="Create your first stock reservation."
        />

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left">

                <th className="py-3">
                  Reservation No
                </th>

                <th>Date</th>

                <th>Warehouse</th>

                <th>Reserved For</th>

                <th>Quantity</th>

                <th>Status</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {reservationData.map((row) => (

                <tr
                  key={row.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-medium">
                    {row.reservationNo}
                  </td>

                  <td>{row.date}</td>

                  <td>{row.warehouse}</td>

                  <td>{row.reservedFor}</td>

                  <td>{row.quantity}</td>

                  <td>

                    <StatusBadge
                      status={row.status}
                    />

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button className="text-blue-600 hover:text-blue-800">

                        <Eye size={18} />

                      </button>

                      <button className="text-yellow-600 hover:text-yellow-700">

                        <Pencil size={18} />

                      </button>

                      <button className="text-red-600 hover:text-red-700">

                        <Trash2 size={18} />

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}