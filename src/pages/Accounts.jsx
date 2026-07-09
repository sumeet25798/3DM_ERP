import AccountsNavbar from "../components/accounts/navigation/AccountsNavbar";

import KPICards from "../components/accounts/dashboard/KPICards";
import IncomeExpenseChart from "../components/accounts/dashboard/IncomeExpenseChart";
import MonthlyRevenue from "../components/accounts/dashboard/MonthlyRevenue";
import GSTSummary from "../components/accounts/dashboard/GSTSummary";
import CashFlowChart from "../components/accounts/dashboard/CashFlowChart";
import RecentInvoicesTable from "../components/accounts/dashboard/RecentInvoicesTable";
import PendingPaymentsTable from "../components/accounts/dashboard/PendingPaymentsTable";
import RecentActivities from "../components/accounts/dashboard/RecentActivities";
import AIInsights from "../components/accounts/dashboard/AIInsights";

import {
  Plus,
  BookOpen,
  Download,
} from "lucide-react";

export default function Accounts() {

  return (

    <div className="space-y-8 pb-10">

      <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">

        <div>

          <h1 className="text-4xl font-bold">
            Accounts
          </h1>

          <p className="text-gray-500 mt-2">
            Manage accounting, GST and banking operations.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow">

            <Plus size={18}/>

            New Invoice

          </button>

          <button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold flex items-center gap-2">

            <BookOpen size={18}/>

            Journal Entry

          </button>

          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2">

            <Download size={18}/>

            Export

          </button>

        </div>

      </div>

      <AccountsNavbar />

      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <IncomeExpenseChart />

        <MonthlyRevenue />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <GSTSummary />

        <CashFlowChart />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentInvoicesTable />

        <PendingPaymentsTable />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentActivities />

        <AIInsights />

      </div>

    </div>

  );

}