import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import MaterialIssueTable from "../../components/inventory/stock/materialIssue/MaterialIssueTable";

export default function MaterialIssue() {

  return (

    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Material Issue
        </h1>

        <p className="text-gray-500">
          Manage issued inventory materials across departments.
        </p>

      </div>

      <MaterialIssueTable />

    </div>

  );

}