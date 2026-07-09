import ManufacturingNavbar from "../components/manufacturing/navigation/ManufacturingNavbar";

import KPICards from "../components/manufacturing/dashboard/KPICards";
import DailyProduction from "../components/manufacturing/dashboard/DailyProduction";
import MachineUtilization from "../components/manufacturing/dashboard/MachineUtilization";
import DepartmentEfficiency from "../components/manufacturing/dashboard/DepartmentEfficiency";
import ProductionTimeline from "../components/manufacturing/dashboard/ProductionTimeline";
import ActiveProductionOrders from "../components/manufacturing/dashboard/ActiveProductionOrders";
import MachineStatus from "../components/manufacturing/dashboard/MachineStatus";
import RecentActivities from "../components/manufacturing/dashboard/RecentActivities";
import AIInsights from "../components/manufacturing/dashboard/AIInsights";

import {
  Plus,
  ClipboardList,
  Download,
} from "lucide-react";

export default function Manufacturing() {

  return (

    <div className="space-y-8 pb-10">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">

        <div>

          <h1 className="text-4xl font-bold">
            Manufacturing
          </h1>

          <p className="text-gray-500 mt-2">
            Manage production, work orders and shop floor operations.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow transition">
            <Plus size={18}/>
            New Production
          </button>

          <button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
            <ClipboardList size={18}/>
            Production Plan
          </button>

          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
            <Download size={18}/>
            Export
          </button>

        </div>

      </div>

      <ManufacturingNavbar />

      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <DailyProduction />

        <MachineUtilization />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <DepartmentEfficiency />

        <ProductionTimeline />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <ActiveProductionOrders />

        <MachineStatus />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentActivities />

        <AIInsights />

      </div>

    </div>

  );

}