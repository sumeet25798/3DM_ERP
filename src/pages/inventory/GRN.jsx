import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import GRNTable from "../../components/inventory/stock/grn/GRNTable";

export default function GRN() {

  return (

    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Goods Receipt Note (GRN)
        </h1>

        <p className="text-gray-500">
          Manage supplier goods receipts and inventory updates.
        </p>

      </div>

      <GRNTable />

    </div>

  );

}