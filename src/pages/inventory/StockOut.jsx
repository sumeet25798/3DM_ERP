import StockOutTable from "../../components/inventory/stock/stockOut/StockOutTable";
import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";

export default function StockOut() {
  return (
    <div className="space-y-6">

      <InventoryNavbar />

      {/* Header */}

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Stock Out
        </h1>

        <p className="text-gray-500 mt-2">
          Manage inventory issued to departments, customers and projects.
        </p>

      </div>

      <StockOutTable />

    </div>
  );
}