import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/materialRequest/BasicInformation";
import RequestDetails from "../../components/inventory/stock/materialRequest/RequestDetails";
import Attachments from "../../components/inventory/stock/materialRequest/Attachments";
import Approval from "../../components/inventory/stock/materialRequest/Approval";

export default function AddMaterialRequest() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Material Request
        </h1>

        <p className="text-gray-500 mt-2">
          Create a new request for inventory materials.
        </p>

      </div>

      <BasicInformation />

      <RequestDetails />

      <Attachments />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/material-request")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Material Request Saved Successfully");
            navigate("/inventory/material-request");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Request
        </button>

      </div>

    </div>

  );

}