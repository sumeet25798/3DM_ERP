import { useState, useEffect } from "react";

import KPICards from "../components/crm/KPICards";
import LeadFunnel from "../components/crm/LeadFunnel";
import RevenueChart from "../components/crm/RevenueChart";
import RecentLeads from "../components/crm/RecentLeads";
import OpportunityPipeline from "../components/crm/OpportunityPipeline";
import FollowupCalendar from "../components/crm/FollowupCalendar";
import AIInsights from "../components/crm/AIInsights";
import Notifications from "../components/crm/Notifications";
import RecentActivities from "../components/crm/RecentActivities";
import AddLeadModal from "../components/crm/AddLeadModal";
import { recentLeads as initialLeads } from "../data/crmData";

export default function CRM() {

  const [openModal, setOpenModal] = useState(false);

  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem("crmLeads");
    return saved ? JSON.parse(saved) : initialLeads;
  });

  useEffect(() => {
    localStorage.setItem("crmLeads", JSON.stringify(leads));
  }, [leads]);

  return (
    <>
      <div className="space-y-8 pb-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">

          <div>
            <h1 className="text-4xl font-bold">
              CRM Dashboard
            </h1>

            <p className="text-gray-500 mt-1">
              Manage leads, customers, quotations and sales activities.
            </p>
          </div>

          <button
            onClick={() => setOpenModal(true)}
            className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
          >
            + Add Lead
          </button>

        </div>

        {/* KPI Cards */}
        <KPICards />

        {/* Lead Funnel & Revenue */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <LeadFunnel />

          <RevenueChart />

        </div>

        {/* Recent Leads & Followups */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <RecentLeads leads={leads}/>

          <FollowupCalendar />

        </div>

        {/* Opportunity Pipeline */}
        <OpportunityPipeline />

        {/* AI & Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <AIInsights />

          <Notifications />

        </div>

        {/* Recent Activities */}
        <RecentActivities />

      </div>

      {/* Add Lead Modal */}
      {openModal && (
        <AddLeadModal
    open={openModal}
    onClose={() => setOpenModal(false)}
    leads={leads}
    setLeads={setLeads}
/>
      )}
    </>
  );
}