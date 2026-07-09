import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import StockAdjustmentTable from "../../components/inventory/stock/stockAdjustment/StockAdjustmentTable";

export default function StockAdjustment() {

  return (

    <div className="space-y-6">

      {/* Inventory Navigation */}

      <InventoryNavbar />

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">
          Stock Adjustment
        </h1>

        <p className="text-gray-500">
          Manage inventory quantity corrections, damaged items,
          expired stock and cycle count adjustments.
        </p>

      </div>

      {/* Table */}

      <StockAdjustmentTable />

    </div>

  );

}