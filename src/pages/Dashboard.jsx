import DashboardNavbar from "../components/dashboard/navigation/DashboardNavbar";

import WelcomeBanner from "../components/dashboard/dashboard/WelcomeBanner";
import KPICards from "../components/dashboard/dashboard/KPICards";
import QuickAccess from "../components/dashboard/dashboard/QuickAccess";
import ProductionTargetChart from "../components/dashboard/dashboard/ProductionTargetChart";
import RevenueExpenseChart from "../components/dashboard/dashboard/RevenueExpenseChart";
import InventoryOverview from "../components/dashboard/dashboard/InventoryOverview";
import MachineStatus from "../components/dashboard/dashboard/MachineStatus";
import PendingApprovals from "../components/dashboard/dashboard/PendingApprovals";
import RecentActivities from "../components/dashboard/dashboard/RecentActivities";
import AIInsights from "../components/dashboard/dashboard/AIInsights";
import TodaySchedule from "../components/dashboard/dashboard/TodaySchedule";
import BusinessStatusBar from "../components/dashboard/dashboard/BusinessStatusBar";

export default function Dashboard() {

  return (

    <div className="space-y-8 pb-10">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold">

          ERP Dashboard

        </h1>

        <p className="text-gray-500 mt-2">

          Welcome to the 3D Magic ERP Executive Dashboard.

        </p>

      </div>

      <DashboardNavbar />

      <WelcomeBanner />

      <BusinessStatusBar />

      <KPICards />

      <QuickAccess />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <ProductionTargetChart />

        <RevenueExpenseChart />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <InventoryOverview />

        <MachineStatus />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <PendingApprovals />

        <RecentActivities />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <AIInsights />

        <TodaySchedule />

      </div>

    </div>

  );

}