import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/stockTransfer/BasicInformation";
import stockTransferTable from "../../components/inventory/stock/stockTransfer/StockTransferTable";
import Attachments from "../../components/inventory/stock/stockTransfer/Attachments";
import Approval from "../../components/inventory/stock/stockTransfer/Approval";
import TransferDetails from "../../components/inventory/stock/stockTransfer/TransferDetails";

export default function AddStockTransfer() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock Transfer
        </h1>

        <p className="text-gray-500 mt-2">
          Transfer inventory between warehouses.
        </p>

      </div>

      <BasicInformation />

      <TransferDetails />

      <Attachments />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/stock-transfer")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Stock Transfer Saved Successfully");
            navigate("/inventory/stock-transfer");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Transfer
        </button>

      </div>

    </div>

  );

}