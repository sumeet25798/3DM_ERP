import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import InventoryCountTable from "../../components/inventory/stock/inventoryCount/InventoryCountTable";

export default function InventoryCount() {

  return (

    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Inventory Counting
        </h1>

        <p className="text-gray-500">
          Manage physical inventory verification and stock reconciliation.
        </p>

      </div>

      <InventoryCountTable />

    </div>

  );

}