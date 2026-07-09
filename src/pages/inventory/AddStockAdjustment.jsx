import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/stockAdjustment/BasicInformation";
import AdjustmentDetails from "../../components/inventory/stock/stockAdjustment/AdjustmentDetails";
import Attachments from "../../components/inventory/stock/stockAdjustment/Attachments";
import Approval from "../../components/inventory/stock/stockAdjustment/Approval";

export default function AddStockAdjustment() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock Adjustment
        </h1>

        <p className="text-gray-500 mt-2">
          Record inventory adjustments for damaged, expired,
          lost or corrected stock.
        </p>

      </div>

      {/* Sections */}

      <BasicInformation />

      <AdjustmentDetails />

      <Attachments />

      <Approval />

      {/* Action Buttons */}

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/stock-adjustment")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Stock Adjustment Saved Successfully");
            navigate("/inventory/stock-adjustment");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Adjustment
        </button>

      </div>

    </div>

  );

}