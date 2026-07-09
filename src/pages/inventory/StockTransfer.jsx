import StockTransferTable from "../../components/inventory/stock/stockTransfer/StockTransferTable";
import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";

export default function StockTransfer() {

  return (

    <div className="space-y-6">

        <InventoryNavbar />

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock Transfer
        </h1>

        <p className="text-gray-500 mt-2">
          Manage warehouse-to-warehouse inventory transfers.
        </p>

      </div>

      <StockTransferTable />

    </div>

  );

}