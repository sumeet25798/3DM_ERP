import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/materialReturn/BasicInformation";
import ReturnDetails from "../../components/inventory/stock/materialReturn/ReturnDetails";
import Attachments from "../../components/inventory/stock/materialReturn/Attachments";
import Approval from "../../components/inventory/stock/materialReturn/Approval";

export default function AddMaterialReturn() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Material Return
        </h1>

        <p className="text-gray-500 mt-2">
          Record returned inventory materials and update warehouse stock.
        </p>

      </div>

      <BasicInformation />

      <ReturnDetails />

      <Attachments />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/material-return")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Material Return Saved Successfully");
            navigate("/inventory/material-return");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Return
        </button>

      </div>

    </div>

  );

}