import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import StockReservationTable from "../../components/inventory/stock/stockReservation/StockReservationTable";

export default function StockReservation() {

  return (

    <div className="space-y-6">

      {/* Inventory Navigation */}

      <InventoryNavbar />

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">
          Stock Reservation
        </h1>

        <p className="text-gray-500">
          Reserve inventory for future orders, projects and production.
        </p>

      </div>

      <StockReservationTable />

    </div>

  );

}