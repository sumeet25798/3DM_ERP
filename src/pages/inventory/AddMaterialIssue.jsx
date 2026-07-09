import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/materialIssue/BasicInformation";
import IssueDetails from "../../components/inventory/stock/materialIssue/IssueDetails";
import Attachments from "../../components/inventory/stock/materialIssue/Attachments";
import Approval from "../../components/inventory/stock/materialIssue/Approval";

export default function AddMaterialIssue() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Material Issue
        </h1>

        <p className="text-gray-500 mt-2">
          Issue inventory materials to departments or employees.
        </p>

      </div>

      <BasicInformation />

      <IssueDetails />

      <Attachments />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/material-issue")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Material Issued Successfully");
            navigate("/inventory/material-issue");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl transition"
        >
          Save Issue
        </button>

      </div>

    </div>

  );

}