import StockInTable from "../../components/inventory/stock/stockIn/StockInTable";
import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";

export default function StockIn() {
  return (
    <div className="space-y-6">

        <InventoryNavbar />

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock In
        </h1>

        <p className="text-gray-500 mt-2">
          Manage incoming inventory transactions across warehouses.
        </p>

      </div>

      <StockInTable />

    </div>
  );
}