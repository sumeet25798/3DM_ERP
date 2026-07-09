import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import MaterialRequestTable from "../../components/inventory/stock/materialRequest/MaterialRequestTable";

export default function MaterialRequest() {

  return (

    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Material Request
        </h1>

        <p className="text-gray-500">
          Manage all material requests raised by departments.
        </p>

      </div>

      <MaterialRequestTable />

    </div>

  );

}