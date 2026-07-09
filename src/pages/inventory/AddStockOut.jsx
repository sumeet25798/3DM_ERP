import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/stockOut/BasicInformation";
import ItemDetails from "../../components/inventory/stock/stockOut/ItemDetails";
import Attachments from "../../components/inventory/stock/stockOut/Attachments";
import Approval from "../../components/inventory/stock/stockOut/Approval";

export default function AddStockOut() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock Out
        </h1>

        <p className="text-gray-500 mt-2">
          Issue inventory items from the warehouse.
        </p>

      </div>

      {/* Sections */}

      <BasicInformation />

      <ItemDetails />

      <Attachments />

      <Approval />

      {/* Action Buttons */}

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/stock-out")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Stock Out Saved Successfully");
            navigate("/inventory/stock-out");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Stock Out
        </button>

      </div>

    </div>

  );

}