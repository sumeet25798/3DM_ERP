import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/stockReservation/BasicInformation";
import ReservationDetails from "../../components/inventory/stock/stockReservation/ReservationDetails";
import Attachments from "../../components/inventory/stock/stockReservation/Attachments";
import Approval from "../../components/inventory/stock/stockReservation/Approval";

export default function AddStockReservation() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock Reservation
        </h1>

        <p className="text-gray-500 mt-2">
          Reserve inventory for sales orders, production and projects.
        </p>

      </div>

      <BasicInformation />

      <ReservationDetails />

      <Attachments />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/stock-reservation")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Stock Reservation Saved Successfully");
            navigate("/inventory/stock-reservation");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Reservation
        </button>

      </div>

    </div>

  );

}