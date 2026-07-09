import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/inventoryCount/BasicInformation";
import CountDetails from "../../components/inventory/stock/inventoryCount/CountDetails";
import Approval from "../../components/inventory/stock/inventoryCount/Approval";

export default function AddInventoryCount() {

  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Inventory Count
        </h1>

        <p className="text-gray-500 mt-2">
          Record physical inventory counts and reconcile stock.
        </p>

      </div>

      <BasicInformation />

      <CountDetails />

      <Approval />

      <div className="flex justify-end gap-4 pb-10">

        <button
          onClick={() => navigate("/inventory/inventory-count")}
          className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Inventory Count Saved Successfully");
            navigate("/inventory/inventory-count");
          }}
          className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl"
        >
          Save Count
        </button>

      </div>

    </div>

  );

}