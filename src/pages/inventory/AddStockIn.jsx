import { useNavigate } from "react-router-dom";

import BasicInformation from "../../components/inventory/stock/stockIn/BasicInformation";
import ItemDetails from "../../components/inventory/stock/stockIn/ItemDetails";
import Pricing from "../../components/inventory/stock/stockIn/Pricing";
import Attachments from "../../components/inventory/stock/stockIn/Attachments";
import Approval from "../../components/inventory/stock/stockIn/Approval";

export default function AddStockIn() {

    const navigate = useNavigate();

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="bg-white rounded-2xl border shadow p-6">

                <h1 className="text-3xl font-bold">
                    Stock In
                </h1>

                <p className="text-gray-500 mt-2">
                    Receive inventory into the warehouse.
                </p>

            </div>

            <BasicInformation />

            <ItemDetails />

            <Pricing />

            <Attachments />

            <Approval />

            <div className="flex justify-end gap-4 pb-10">

                <button
                    onClick={() => navigate("/inventory")}
                    className="border px-6 py-3 rounded-xl hover:bg-gray-100"
                >
                    Cancel
                </button>

                <button
                    className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl"
                >
                    Save Stock In
                </button>

            </div>

        </div>

    );

}