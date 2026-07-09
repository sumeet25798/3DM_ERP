import ItemFilters from "../../components/inventory/itemMaster/ItemFilters";
import ItemMasterTable from "../../components/inventory/itemMaster/ItemMasterTable";
import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";

export default function ItemMaster() {
  return (
<div className="space-y-6">

    <InventoryNavbar />

    <div>

        <h1 className="text-3xl font-bold">
            Item Master
        </h1>

        <p className="text-gray-500">
            Manage all inventory items across warehouses.
        </p>

    </div>

    <div className="bg-white p-10 rounded-xl shadow">

        <ItemFilters />

        <ItemMasterTable />

    </div>

</div>
  );
}