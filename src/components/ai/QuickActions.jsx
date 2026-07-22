import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Mail,
  BarChart3,
  ShoppingCart,
  Package,
  ClipboardCheck,
  Factory,
  Boxes,
  Users,
  DollarSign,
  Settings,
  Workflow,
  ArrowRight,
} from "lucide-react";

/* ==========================================================
   Dashboard Actions
========================================================== */

const dashboardActions = [
  {
    id: 1,
    title: "Generate Report",
    description:
      "Generate today's complete business performance report.",
    icon: FileText,
    color: "red",
  },

  {
    id: 2,
    title: "Draft Email",
    description:
      "Compose AI-powered business emails instantly.",
    icon: Mail,
    color: "red",
  },

  {
    id: 3,
    title: "Open Analytics",
    description:
      "View AI-powered business insights and trends.",
    icon: BarChart3,
    color: "red",
  },

  {
    id: 4,
    title: "Automation",
    description:
      "Create intelligent workflows and AI automations.",
    icon: Workflow,
    color: "red",
  },
];

/* ==========================================================
   Inventory Actions
========================================================== */

const inventoryActions = [
  {
    id: 1,
    title: "Generate Report",
    description:
      "Generate an AI inventory report with stock valuation and movement.",
    icon: FileText,
    color: "red",
  },

  {
    id: 2,
    title: "Purchase Request",
    description:
      "Create an AI-assisted purchase request for low-stock materials.",
    icon: ShoppingCart,
    color: "red",
  },

  {
    id: 3,
    title: "Open Analytics",
    description:
      "Analyze warehouse utilization and inventory performance.",
    icon: Boxes,
    color: "red",
  },

  {
    id: 4,
    title: "Inventory Forecast",
    description:
      "Predict future inventory demand using AI forecasting.",
    icon: Package,
    color: "red",
  },
];

/* ==========================================================
   BOM Actions
========================================================== */

const bomActions = [
  {
    id: 1,
    title: "Review BOM",
    description:
      "Review active Bill of Materials revisions.",
    icon: ClipboardCheck,
    color: "red",
  },

  {
    id: 2,
    title: "Cost Analysis",
    description:
      "Analyze component costs across different BOM revisions.",
    icon: DollarSign,
    color: "red",
  },

  {
    id: 3,
    title: "Generate Report",
    description:
      "Generate a detailed BOM structure and costing report.",
    icon: FileText,
    color: "red",
  },

  {
    id: 4,
    title: "Compare Revisions",
    description:
      "Compare multiple BOM revisions using AI insights.",
    icon: Workflow,
    color: "red",
  },
];

/* ==========================================================
   Manufacturing Actions
========================================================== */

const manufacturingActions = [
  {
    id: 1,
    title: "Generate Report",
    description:
      "Generate AI-powered production efficiency and output reports.",
    icon: FileText,
    color: "red",
  },

  {
    id: 2,
    title: "Machine Analytics",
    description:
      "Analyze machine utilization, performance, and downtime.",
    icon: Factory,
    color: "red",
  },

  {
    id: 3,
    title: "Maintenance Plan",
    description:
      "Create AI-assisted preventive maintenance schedules.",
    icon: Settings,
    color: "red",
  },

  {
    id: 4,
    title: "Optimize Production",
    description:
      "Receive AI recommendations to improve production efficiency.",
    icon: Workflow,
    color: "red",
  },
];


/* ==========================================================
   Quality Actions
========================================================== */

const qualityActions = [
  {
    id: 1,
    title: "Inspection Report",
    description:
      "Generate quality inspection summary with pass/fail analysis.",
    icon: ClipboardCheck,
    color: "cyan",
  },

  {
    id: 2,
    title: "Review NCR",
    description:
      "Analyze active Non-Conformance Reports and corrective actions.",
    icon: FileText,
    color: "red",
  },

  {
    id: 3,
    title: "CAPA Dashboard",
    description:
      "Monitor corrective and preventive action progress.",
    icon: Workflow,
    color: "purple",
  },

  {
    id: 4,
    title: "Quality Analytics",
    description:
      "View AI-generated quality trends and defect analysis.",
    icon: BarChart3,
    color: "emerald",
  },
];

/* ==========================================================
   CRM Actions
========================================================== */

const crmActions = [
  {
    id: 1,
    title: "Generate Sales Report",
    description:
      "Generate lead conversion and sales performance report.",
    icon: FileText,
    color: "cyan",
  },

  {
    id: 2,
    title: "Follow-up Email",
    description:
      "Draft personalized follow-up emails for selected customers.",
    icon: Mail,
    color: "blue",
  },

  {
    id: 3,
    title: "Lead Analytics",
    description:
      "Analyze customer pipeline and conversion opportunities.",
    icon: BarChart3,
    color: "purple",
  },

  {
    id: 4,
    title: "Customer Insights",
    description:
      "View AI-powered customer engagement recommendations.",
    icon: Users,
    color: "emerald",
  },
];

/* ==========================================================
   Accounts Actions
========================================================== */

const accountsActions = [
  {
    id: 1,
    title: "Financial Report",
    description:
      "Generate revenue, expense and receivables summary.",
    icon: FileText,
    color: "cyan",
  },

  {
    id: 2,
    title: "GST Summary",
    description:
      "Prepare GST reconciliation and filing reports.",
    icon: DollarSign,
    color: "orange",
  },

  {
    id: 3,
    title: "Outstanding Payments",
    description:
      "Review pending receivables and overdue invoices.",
    icon: DollarSign,
    color: "red",
  },

  {
    id: 4,
    title: "Cash Flow Analytics",
    description:
      "Analyze cash flow trends and forecasts.",
    icon: BarChart3,
    color: "green",
  },
];

/* ==========================================================
   Finance Actions
========================================================== */

const financeActions = [
  {
    id: 1,
    title: "Budget Analysis",
    description:
      "Compare planned and actual department budgets.",
    icon: BarChart3,
    color: "cyan",
  },

  {
    id: 2,
    title: "Forecast Revenue",
    description:
      "Generate AI-powered financial forecasts.",
    icon: DollarSign,
    color: "green",
  },

  {
    id: 3,
    title: "Investment Report",
    description:
      "Review financial performance and investment metrics.",
    icon: FileText,
    color: "purple",
  },

  {
    id: 4,
    title: "Optimization Suggestions",
    description:
      "Receive AI recommendations to optimize business costs.",
    icon: Workflow,
    color: "orange",
  },
];

/* ==========================================================
   HR Actions
========================================================== */

const hrActions = [
  {
    id: 1,
    title: "Attendance Analytics",
    description:
      "Analyze employee attendance and absenteeism trends.",
    icon: Users,
    color: "cyan",
  },

  {
    id: 2,
    title: "Leave Management",
    description:
      "Review and approve pending employee leave requests.",
    icon: ClipboardCheck,
    color: "blue",
  },

  {
    id: 3,
    title: "Training Suggestions",
    description:
      "AI-generated employee training recommendations.",
    icon: Workflow,
    color: "purple",
  },

  {
    id: 4,
    title: "HR Reports",
    description:
      "Generate workforce and productivity reports.",
    icon: FileText,
    color: "emerald",
  },
];

/* ==========================================================
   Projects Actions
========================================================== */

const projectActions = [
  {
    id: 1,
    title: "Project Dashboard",
    description:
      "Open AI-powered project progress dashboard.",
    icon: BarChart3,
    color: "cyan",
  },

  {
    id: 2,
    title: "Timeline Report",
    description:
      "Generate project timeline and milestone reports.",
    icon: FileText,
    color: "purple",
  },

  {
    id: 3,
    title: "Resource Planning",
    description:
      "Optimize resource allocation across active projects.",
    icon: Users,
    color: "orange",
  },

  {
    id: 4,
    title: "Risk Analysis",
    description:
      "View AI-generated project risk assessment.",
    icon: Workflow,
    color: "red",
  },
];

/* ==========================================================
   Default Actions
========================================================== */

const defaultActions = [
  {
    id: 1,
    title: "AI Analysis",
    description:
      "Generate intelligent insights for the current ERP module.",
    icon: Workflow,
    color: "cyan",
  },
];

/* ==========================================================
   Module Mapping
========================================================== */

const quickActionMap = {
  Dashboard: dashboardActions,
  Inventory: inventoryActions,
  BOM: bomActions,
  Manufacturing: manufacturingActions,
  Quality: qualityActions,
  CRM: crmActions,
  Accounts: accountsActions,
  Finance: financeActions,
  HR: hrActions,
  Projects: projectActions,
};

/* ==========================================================
   Helper
========================================================== */

const getQuickActions = (module) => {
  return quickActionMap[module] || defaultActions;
};

/* ==========================================================
   Color Styles
========================================================== */



/* ==========================================================
   Quick Action Card
========================================================== */

const QuickActionCard = ({ action, index }) => {
  const Icon = action.icon;

  return (
    <motion.button
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
      }}
      whileHover={{
        y: -2,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-red-100
        bg-white
        px-5
        py-4
        transition-all
        duration-300
        hover:border-red-400
        hover:shadow-lg
      "
    >
      <div className="flex items-center gap-4">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
          <Icon
            size={20}
            className="text-red-700"
          />
        </div>

        <span className="font-medium text-slate-800">
          {action.title}
        </span>

      </div>

      <ArrowRight
        size={18}
        className="text-red-600"
      />
    </motion.button>
  );
};

/* ==========================================================
   Main Component
========================================================== */

const QuickActions = ({ module }) => {
  const actions = getQuickActions(module);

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
        delay: 0.3,
      }}
      className="space-y-5"
    >
      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          Quick Actions
        </h2>

        <p className="mt-2 text-slate-600">
          Frequently used AI actions for the
          current ERP module.
        </p>

      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-2">

        {actions.map((action, index) => (
          <QuickActionCard
            key={action.id}
            action={action}
            index={index}
          />
        ))}

      </div>

    </motion.section>
  );
};

export default QuickActions;