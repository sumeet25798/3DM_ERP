import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import MaterialReturnTable from "../../components/inventory/stock/materialReturn/MaterialReturnTable";

export default function MaterialReturn() {

  return (

    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Material Return
        </h1>

        <p className="text-gray-500">
          Manage returned inventory materials across departments.
        </p>

      </div>

      <MaterialReturnTable />

    </div>

  );

}