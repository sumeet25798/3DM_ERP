import { useNavigate } from "react-router-dom";

import WarehouseInformation from "../../components/inventory/warehouse/WarehouseInformation";
import WarehouseCapacity from "../../components/inventory/warehouse/WarehouseCapacity";
import WarehouseLocation from "../../components/inventory/warehouse/WarehouseLocation";
import WarehouseManager from "../../components/inventory/warehouse/WarehouseManager";
import WarehouseSettings from "../../components/inventory/warehouse/WarehouseSettings";
import WarehouseDocuments from "../../components/inventory/warehouse/WarehouseDocuments";

export default function AddWarehouse() {

    const navigate = useNavigate();

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="bg-white rounded-2xl shadow border p-6">

                <h1 className="text-3xl font-bold">
                    Add Warehouse
                </h1>

                <p className="text-gray-500 mt-2">
                    Create a new warehouse for inventory management.
                </p>

            </div>

            <WarehouseInformation />

            <WarehouseCapacity />

            <WarehouseLocation />

            <WarehouseManager />

            <WarehouseSettings />

            <WarehouseDocuments />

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
                    Save Warehouse
                </button>

            </div>

        </div>

    );

}