import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import WarehouseTable from "../../components/inventory/warehouse/WarehouseTable";

export default function Warehouse() {
  return (
    <div className="space-y-6">

      {/* Inventory Navigation */}

      <InventoryNavbar />

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">
          Warehouses
        </h1>

        <p className="text-gray-500">
          Manage warehouses, storage locations and capacities.
        </p>

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <WarehouseTable />

      </div>

    </div>
  );
}