import QualityNavbar from "../components/quality/navigation/QualityNavbar";

import KPICards from "../components/quality/dashboard/KPICards";
import InspectionTrend from "../components/quality/dashboard/InspectionTrend";
import DefectAnalysis from "../components/quality/dashboard/DefectAnalysis";
import SupplierQualityRating from "../components/quality/dashboard/SupplierQualityRating";
import ComplaintTrend from "../components/quality/dashboard/ComplaintTrend";
import TodayInspectionTable from "../components/quality/dashboard/TodayInspectionTable";
import NCRTable from "../components/quality/dashboard/NCRTable";
import RecentActivities from "../components/quality/dashboard/RecentActivities";
import AIInsights from "../components/quality/dashboard/AIInsights";

import {
  Plus,
  ShieldAlert,
  Download,
} from "lucide-react";

export default function Quality() {

  return (

    <div className="space-y-8 pb-10">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">

        <div>

          <h1 className="text-4xl font-bold">

            Quality Management

          </h1>

          <p className="text-gray-500 mt-2">

            Ensure product quality across the complete manufacturing lifecycle.

          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow transition">

            <Plus size={18}/>

            New Inspection

          </button>

          <button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">

            <ShieldAlert size={18}/>

            Create NCR

          </button>

          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition">

            <Download size={18}/>

            Export

          </button>

        </div>

      </div>

      <QualityNavbar />

      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <InspectionTrend />

        <DefectAnalysis />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <SupplierQualityRating />

        <ComplaintTrend />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <TodayInspectionTable />

        <NCRTable />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentActivities />

        <AIInsights />

      </div>

    </div>

  );

}