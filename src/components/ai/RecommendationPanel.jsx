import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  TrendingUp,
  TrendingDown,
  Package,
  Factory,
  Boxes,
  ClipboardCheck,
  DollarSign,
  Users,
  Hammer,
  ArrowRight,
  Sparkles,
} from "lucide-react";

/* =========================================================
   Priority Colors
========================================================= */

const priorityStyles = {
  Critical: {
    badge:
      "bg-red-500/10 text-red-400 border-red-500/20",
    icon: AlertTriangle,
  },

  High: {
    badge:
      "bg-orange-500/10 text-orange-400 border-orange-500/20",
    icon: TrendingUp,
  },

  Medium: {
    badge:
      "bg-yellow-500/10 text-yellow-300 border-yellow-500/20",
    icon: Clock3,
  },

  Low: {
    badge:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    icon: CheckCircle2,
  },
};

/* =========================================================
   Dashboard Recommendations
========================================================= */

const dashboardRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "18 Pending Approvals",
    description:
      "Management approvals are pending and require immediate attention.",
    action: "Review",
    icon: ClipboardCheck,
  },

  {
    id: 2,
    priority: "High",
    title: "Production Efficiency +8%",
    description:
      "Production efficiency has improved compared to last week.",
    action: "Analyze",
    icon: Factory,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Revenue Growing",
    description:
      "Revenue trend remains positive this month.",
    action: "View",
    icon: DollarSign,
  },

  {
    id: 4,
    priority: "Low",
    title: "Business Healthy",
    description:
      "No major operational issues detected.",
    action: "Details",
    icon: Sparkles,
  },
];

/* =========================================================
   Inventory Recommendations
========================================================= */

const inventoryRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "14 Low Stock Items",
    description:
      "Some materials have crossed the reorder threshold.",
    action: "Reorder",
    icon: Package,
  },

  {
    id: 2,
    priority: "High",
    title: "Warehouse at 82%",
    description:
      "Warehouse utilization is approaching capacity.",
    action: "View",
    icon: Boxes,
  },

  {
    id: 3,
    priority: "Medium",
    title: "8 Pending GRNs",
    description:
      "Goods receipt verification is still pending.",
    action: "Open",
    icon: ClipboardCheck,
  },

  {
    id: 4,
    priority: "Low",
    title: "98% Inventory Accuracy",
    description:
      "Inventory records remain accurate.",
    action: "Details",
    icon: CheckCircle2,
  },
];

/* =========================================================
   BOM Recommendations
========================================================= */

const bomRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "3 Pending BOM Approvals",
    description:
      "Engineering approval is required before production.",
    action: "Review",
    icon: ClipboardCheck,
  },

  {
    id: 2,
    priority: "High",
    title: "Material Cost +5.8%",
    description:
      "Material prices have increased recently.",
    action: "Analyze",
    icon: DollarSign,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Duplicate Components",
    description:
      "Potential duplicate materials detected.",
    action: "Inspect",
    icon: Hammer,
  },

  {
    id: 4,
    priority: "Low",
    title: "Revision History Healthy",
    description:
      "Recent revisions are synchronized successfully.",
    action: "View",
    icon: TrendingUp,
  },
];


/* =========================================================
   Manufacturing Recommendations
========================================================= */

const manufacturingRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "4 Delayed Work Orders",
    description:
      "Production orders are behind schedule.",
    action: "Review",
    icon: Factory,
  },

  {
    id: 2,
    priority: "High",
    title: "Machine Utilization 92%",
    description:
      "Machines are operating near full capacity.",
    action: "Analyze",
    icon: Factory,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Efficiency Above Target",
    description:
      "AI recommends increasing production throughput.",
    action: "Optimize",
    icon: TrendingUp,
  },

  {
    id: 4,
    priority: "Low",
    title: "Materials Available",
    description:
      "Raw materials are ready for production.",
    action: "View",
    icon: Package,
  },
];

/* =========================================================
   Production Planning Recommendations
========================================================= */

const productionPlanningRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "Schedule Conflict",
    description:
      "Two production orders overlap.",
    action: "Resolve",
    icon: AlertTriangle,
  },

  {
    id: 2,
    priority: "High",
    title: "Capacity +9%",
    description:
      "AI detected additional production capacity.",
    action: "Optimize",
    icon: TrendingUp,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Idle Resources",
    description:
      "Three machines remain underutilized.",
    action: "Assign",
    icon: Factory,
  },

  {
    id: 4,
    priority: "Low",
    title: "Forecast On Track",
    description:
      "Production targets are expected to be achieved.",
    action: "View",
    icon: CheckCircle2,
  },
];

/* =========================================================
   Quality Recommendations
========================================================= */

const qualityRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "6 New NCRs",
    description:
      "New quality issues require investigation.",
    action: "Review",
    icon: AlertTriangle,
  },

  {
    id: 2,
    priority: "High",
    title: "5 CAPAs Pending",
    description:
      "Corrective actions remain open.",
    action: "Open",
    icon: ClipboardCheck,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Inspection Rate 98.6%",
    description:
      "Inspection performance continues improving.",
    action: "Report",
    icon: TrendingUp,
  },

  {
    id: 4,
    priority: "Low",
    title: "Complaints ↓11%",
    description:
      "Customer complaints have decreased.",
    action: "Details",
    icon: CheckCircle2,
  },
];

/* =========================================================
   CRM Recommendations
========================================================= */

const crmRecommendations = [
  {
    id: 1,
    priority: "High",
    title: "7 Hot Leads",
    description:
      "High-value leads require immediate follow-up.",
    action: "Contact",
    icon: Users,
  },

  {
    id: 2,
    priority: "Medium",
    title: "3 Sales Opportunities",
    description:
      "AI predicts strong conversion chances.",
    action: "View",
    icon: TrendingUp,
  },

  {
    id: 3,
    priority: "Medium",
    title: "12 Follow-ups Due",
    description:
      "Customers are waiting for responses.",
    action: "Schedule",
    icon: Users,
  },

  {
    id: 4,
    priority: "Low",
    title: "Customer Satisfaction High",
    description:
      "Customer engagement remains positive.",
    action: "Insights",
    icon: CheckCircle2,
  },
];

/* =========================================================
   Accounts Recommendations
========================================================= */

const accountsRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "₹1.3M Receivables",
    description:
      "Outstanding invoices require attention.",
    action: "Review",
    icon: DollarSign,
  },

  {
    id: 2,
    priority: "High",
    title: "Cash Flow Positive",
    description:
      "Supplier payments are due this week.",
    action: "Report",
    icon: TrendingUp,
  },

  {
    id: 3,
    priority: "Medium",
    title: "GST Filing Due",
    description:
      "Prepare GST reconciliation reports.",
    action: "Open",
    icon: ClipboardCheck,
  },

  {
    id: 4,
    priority: "Low",
    title: "Expenses On Budget",
    description:
      "Monthly expenses remain under control.",
    action: "Details",
    icon: CheckCircle2,
  },
];

/* =========================================================
   Finance Recommendations
========================================================= */

const financeRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "Budget Variance 7.4%",
    description:
      "Manufacturing expenses exceeded budget.",
    action: "Analyze",
    icon: TrendingDown,
  },

  {
    id: 2,
    priority: "High",
    title: "Investment Opportunity",
    description:
      "AI predicts strong ROI for automation.",
    action: "Forecast",
    icon: TrendingUp,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Expense Optimization",
    description:
      "AI recommends reducing operational costs.",
    action: "Optimize",
    icon: DollarSign,
  },

  {
    id: 4,
    priority: "Low",
    title: "Financial Health Stable",
    description:
      "Overall financial indicators remain healthy.",
    action: "View",
    icon: CheckCircle2,
  },
];


/* =========================================================
   HR Recommendations
========================================================= */

const hrRecommendations = [
  {
    id: 1,
    priority: "High",
    title: "Attendance Below Target",
    description:
      "Manufacturing attendance has dropped today.",
    action: "Review",
    icon: Users,
  },

  {
    id: 2,
    priority: "Medium",
    title: "9 Leave Requests",
    description:
      "Manager approval is pending.",
    action: "Approve",
    icon: ClipboardCheck,
  },

  {
    id: 3,
    priority: "Medium",
    title: "Safety Training Due",
    description:
      "AI recommends training for new operators.",
    action: "Schedule",
    icon: TrendingUp,
  },

  {
    id: 4,
    priority: "Low",
    title: "Employee Satisfaction Up",
    description:
      "Employee engagement continues improving.",
    action: "Insights",
    icon: CheckCircle2,
  },
];

/* =========================================================
   Projects Recommendations
========================================================= */

const projectRecommendations = [
  {
    id: 1,
    priority: "Critical",
    title: "Project Delay Risk",
    description:
      "Project Alpha is at risk of delay.",
    action: "Review",
    icon: AlertTriangle,
  },

  {
    id: 2,
    priority: "High",
    title: "Resources Near Capacity",
    description:
      "Engineering resources require attention.",
    action: "Allocate",
    icon: Users,
  },

  {
    id: 3,
    priority: "Medium",
    title: "82% Milestones Complete",
    description:
      "Project execution is progressing well.",
    action: "Dashboard",
    icon: TrendingUp,
  },

  {
    id: 4,
    priority: "Low",
    title: "Risk Within Limits",
    description:
      "Project risks remain under control.",
    action: "Analyze",
    icon: CheckCircle2,
  },
];

/* =========================================================
   Default Recommendations
========================================================= */

const defaultRecommendations = [
  {
    id: 1,
    priority: "Low",
    title: "AI Analysis Running",
    description:
      "Preparing insights for this ERP module.",
    action: "Refresh",
    icon: Sparkles,
  },
];

/* =========================================================
   Recommendation Mapping
========================================================= */

const recommendationMap = {
  Dashboard: dashboardRecommendations,

  Inventory: inventoryRecommendations,

  BOM: bomRecommendations,

  Manufacturing: manufacturingRecommendations,

  "Production Planning": productionPlanningRecommendations,

  Quality: qualityRecommendations,

  CRM: crmRecommendations,

  Accounts: accountsRecommendations,

  Finance: financeRecommendations,

  HR: hrRecommendations,

  Projects: projectRecommendations,
};

/* =========================================================
   Helper Function
========================================================= */

const getRecommendations = (module) => {
  return (
    recommendationMap[module] ||
    defaultRecommendations
  );
};



/* =========================================================
   Recommendation Card
========================================================= */

const RecommendationCard = ({ recommendation, index }) => {
  const { badge, icon: PriorityIcon } =
    priorityStyles[recommendation.priority];

  const CardIcon = recommendation.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: index * 0.05,
      }}
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-red-100
        bg-white
        p-5
        transition-all
        duration-300
        hover:border-red-300
        hover:shadow-md
      "
    >
      <div className="flex items-center gap-4">

        <div className="rounded-xl bg-red-50 p-3">
          <CardIcon
            size={22}
            className="text-red-700"
          />
        </div>

        <div>

          <h3 className="font-semibold text-slate-800">
            {recommendation.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {recommendation.description}
          </p>

        </div>

      </div>

      <button className="flex items-center gap-2 text-red-700 font-medium hover:text-red-600">

        {recommendation.action}

        <ArrowRight size={16} />

      </button>

    </motion.div>
  );
};

/* =========================================================
   Main Component
========================================================= */

const RecommendationPanel = ({ module }) => {
  const recommendations = useMemo(() => {
    return getRecommendations(module);
  }, [module]);

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.25,
      }}
      className="space-y-5"
    >
      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          AI Recommendations
        </h2>

        <p className="mt-2 text-slate-600">
          Intelligent recommendations generated by
          3D Magic Copilot based on your current
          ERP module.
        </p>

      </div>

      <div className="space-y-4">

        {recommendations.map((recommendation, index) => (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
            index={index}
          />
        ))}

      </div>
    </motion.section>
  );
};

export default RecommendationPanel;