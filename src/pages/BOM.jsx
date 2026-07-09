import BOMNavbar from "../components/bom/navigation/BOMNavbar";

import KPICards from "../components/bom/dashboard/KPICards";
import BOMByProduct from "../components/bom/dashboard/BOMByProduct";
import RevisionTrend from "../components/bom/dashboard/RevisionTrend";
import ComponentCostDistribution from "../components/bom/dashboard/ComponentCostDistribution";
import MaterialConsumption from "../components/bom/dashboard/MaterialConsumption";
import RecentBOMTable from "../components/bom/dashboard/RecentBOMTable";
import PendingApprovalTable from "../components/bom/dashboard/PendingApprovalTable";
import RecentActivities from "../components/bom/dashboard/RecentActivities";
import AIInsights from "../components/bom/dashboard/AIInsights";

import {
  Plus,
  Upload,
  Download,
} from "lucide-react";

export default function BOM() {

  return (

    <div className="space-y-8 pb-10">

      {/* Header */}

<div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">

  {/* Left */}

  <div>

    <h1 className="text-4xl font-bold">
      Bill of Materials
    </h1>

    <p className="text-gray-500 mt-2">
      Manage engineering, manufacturing and product BOMs.
    </p>

  </div>

  {/* Right */}

  <div className="flex flex-wrap gap-3">

    {/* <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold shadow transition">
      + New BOM
    </button>

    <button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold transition">
      Import BOM
    </button>

    <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold transition">
      Export
    </button> */}

    <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow transition">
  <Plus size={18} />
  New BOM
</button>

<button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
  <Upload size={18} />
  Import
</button>

<button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
  <Download size={18} />
  Export
</button>

  </div>

</div>


      <BOMNavbar />

      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <BOMByProduct />

        <RevisionTrend />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <ComponentCostDistribution />

        <MaterialConsumption />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentBOMTable />

        <PendingApprovalTable />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

  <RecentActivities />

  <AIInsights />

</div>

    </div>

  );

}