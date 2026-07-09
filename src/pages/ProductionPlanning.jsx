import ProductionPlanningNavbar from "../components/productionPlanning/navigation/ProductionPlanningNavbar";

import KPICards from "../components/productionPlanning/dashboard/KPICards";
import DailyProductionPlan from "../components/productionPlanning/dashboard/DailyProductionPlan";
import WeeklyProductionPlan from "../components/productionPlanning/dashboard/WeeklyProductionPlan";
import MachineLoad from "../components/productionPlanning/dashboard/MachineLoad";
import DepartmentCapacity from "../components/productionPlanning/dashboard/DepartmentCapacity";
import TodayPlansTable from "../components/productionPlanning/dashboard/TodayPlansTable";
import MaterialShortageTable from "../components/productionPlanning/dashboard/MaterialShortageTable";
import RecentActivities from "../components/productionPlanning/dashboard/RecentActivities";
import AIInsights from "../components/productionPlanning/dashboard/AIInsights";

import {
  Plus,
  CalendarRange,
  Download,
} from "lucide-react";

export default function ProductionPlanning() {

  return (

    <div className="space-y-8 pb-10">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">

        <div>

          <h1 className="text-4xl font-bold">
            Production Planning
          </h1>

          <p className="text-gray-500 mt-2">
            Plan, schedule and optimize manufacturing operations.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow transition">
            <Plus size={18}/>
            New Plan
          </button>

          <button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
            <CalendarRange size={18}/>
            Generate MRP
          </button>

          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
            <Download size={18}/>
            Export
          </button>

        </div>

      </div>

      <ProductionPlanningNavbar />

      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <DailyProductionPlan />

        <WeeklyProductionPlan />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <MachineLoad />

        <DepartmentCapacity />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <TodayPlansTable />

        <MaterialShortageTable />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentActivities />

        <AIInsights />

      </div>

    </div>

  );

}