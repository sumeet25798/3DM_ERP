import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import EmailGenerator from "../components/ai/EmailGenerator";
import AnalyticsPanel from "../components/ai/AnalyticsPanel";
import ReportGenerator from "../components/ai/ReportGenerator";
import Automation from "../components/ai/Automation";

import {
  AIWorkspaceLoader,
  AIHeader,
  AITabs,
  SummaryPanel,
  KPIInsights,
  RecommendationPanel,
  QuickActions,
  ChatContainer,
} from "../components/ai";

const moduleMap = {
  "/dashboard": "Dashboard",
  "/crm": "CRM",
  "/inventory": "Inventory",
  "/bom": "BOM",
  "/manufacturing": "Manufacturing",
  "/production-planning": "Production Planning",
  "/quality": "Quality",
  "/accounts": "Accounts",
  "/finance": "Finance",
  "/projects": "Projects",
  "/hr": "HR",
};

const AICopilot = ({ onBack }) => {
  const location = useLocation();
//   const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const currentModule = useMemo(() => {
    if (location.state?.module) {
      return location.state.module;
    }

    const match = Object.keys(moduleMap).find((route) =>
      location.pathname.startsWith(route)
    );

    return match ? moduleMap[match] : "Dashboard";
  }, [location]);

  return (
    <div className="h-full overflow-hidden rounded-2xl bg-slate-50">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AIWorkspaceLoader />
          </motion.div>
        ) : (
          <motion.div
            key="workspace"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex h-full flex-col"
          >
            <AIHeader
                  module={currentModule}
    onBack={onBack}
            />

            <AITabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            <div className="flex-1 overflow-y-auto bg-slate-50 p-8 scrollbar-hide">

              {/* ============================
                  OVERVIEW
              ============================ */}

{activeTab === "Overview" && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.4 }}
    className="space-y-8"
  >
    <SummaryPanel module={currentModule} />

    <KPIInsights module={currentModule} />

    <RecommendationPanel module={currentModule} />

    <QuickActions module={currentModule} />
  </motion.div>
)}

              {/* ============================
                  ANALYTICS
              ============================ */}

              {activeTab === "Analytics" && (
                <AnalyticsPanel />
              )}

              {/* ============================
                  REPORTS
              ============================ */}

              {activeTab === "Reports" && (
                <ReportGenerator />
              )}

              {/* ============================
                  AUTOMATION
              ============================ */}

              {activeTab === "Automation" && (
                <Automation />
              )}

              {/* ============================
                  CHAT
              ============================ */}

              {activeTab === "Chat" && (
                <div className="mx-auto max-w-6xl">

                  <ChatContainer
                    module={currentModule}
                    fullScreen
                  />

                </div>
              )}

              {/* email  */}
{activeTab === "Email" && (
  <EmailGenerator />
)}

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AICopilot;