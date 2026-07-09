import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/grn/BasicInformation";
import SupplierDetails from "../../components/inventory/stock/grn/SupplierDetails";
import MaterialDetails from "../../components/inventory/stock/grn/MaterialDetails";
import Attachments from "../../components/inventory/stock/grn/Attachments";
import Approval from "../../components/inventory/stock/grn/Approval";

export default function AddGRN() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Add Goods Receipt Note
        </h1>

        <p className="text-gray-500 mt-2">
          Record goods received from suppliers and update inventory.
        </p>

      </div>

      <BasicInformation />

      <SupplierDetails />

      <MaterialDetails />

      <Attachments />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/grn")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("GRN Saved Successfully");
            navigate("/inventory/grn");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save GRN
        </button>

      </div>

    </div>

  );

}