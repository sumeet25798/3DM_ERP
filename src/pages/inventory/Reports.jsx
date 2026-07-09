import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import ReportCards from "../../components/inventory/reports/ReportCards";
import ReportTable from "../../components/inventory/reports/ReportTable";

export default function Reports() {
  return (
    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Inventory Reports
        </h1>

        <p className="text-gray-500">
          View and export inventory analytics and reports.
        </p>

      </div>

      <ReportCards />

      <ReportTable />

    </div>
  );
}