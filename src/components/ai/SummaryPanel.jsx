import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Boxes,
  Factory,
  Package,
  ClipboardCheck,
  DollarSign,
  Users,
  Briefcase,
} from "lucide-react";

const moduleContent = {
  Dashboard: {
    title: "Executive Business Summary",
    description:
      "Overall business performance is stable with healthy production throughput and improving revenue trends.",
    metrics: [
      {
        icon: TrendingUp,
        title: "Revenue",
        value: "+12.4%",
        positive: true,
      },
      {
        icon: Factory,
        title: "Production",
        value: "94%",
        positive: true,
      },
      {
        icon: Activity,
        title: "Business Health",
        value: "Excellent",
        positive: true,
      },
    ],
  },

  Inventory: {
    title: "Inventory Overview",
    description:
      "Inventory levels remain healthy with a few low-stock materials requiring attention.",
    metrics: [
      {
        icon: Package,
        title: "Low Stock",
        value: "14 Items",
        positive: false,
      },
      {
        icon: Boxes,
        title: "Warehouse Usage",
        value: "78%",
        positive: true,
      },
      {
        icon: ClipboardCheck,
        title: "Pending GRN",
        value: "8",
        positive: false,
      },
    ],
  },

  Manufacturing: {
    title: "Manufacturing Summary",
    description:
      "Production lines are operating efficiently with minor delays in one work center.",
    metrics: [
      {
        icon: Factory,
        title: "Machine Utilization",
        value: "91%",
        positive: true,
      },
      {
        icon: Activity,
        title: "Efficiency",
        value: "96%",
        positive: true,
      },
      {
        icon: TrendingDown,
        title: "Delayed Orders",
        value: "4",
        positive: false,
      },
    ],
  },

  Quality: {
    title: "Quality Overview",
    description:
      "Quality performance remains within acceptable limits with reduced defect rates.",
    metrics: [
      {
        icon: ClipboardCheck,
        title: "Inspections",
        value: "246",
        positive: true,
      },
      {
        icon: TrendingDown,
        title: "NCR",
        value: "6",
        positive: false,
      },
      {
        icon: Activity,
        title: "CAPA",
        value: "18 Active",
        positive: true,
      },
    ],
  },

  Accounts: {
    title: "Financial Summary",
    description:
      "Revenue continues to increase while maintaining a healthy cash flow position.",
    metrics: [
      {
        icon: DollarSign,
        title: "Revenue",
        value: "₹24.8M",
        positive: true,
      },
      {
        icon: TrendingUp,
        title: "Cash Flow",
        value: "+8%",
        positive: true,
      },
      {
        icon: TrendingDown,
        title: "Outstanding",
        value: "₹1.3M",
        positive: false,
      },
    ],
  },

  CRM: {
    title: "Customer Insights",
    description:
      "Lead conversion has improved this month with increased customer engagement.",
    metrics: [
      {
        icon: Users,
        title: "Leads",
        value: "184",
        positive: true,
      },
      {
        icon: TrendingUp,
        title: "Conversion",
        value: "32%",
        positive: true,
      },
      {
        icon: Briefcase,
        title: "Open Deals",
        value: "41",
        positive: true,
      },
    ],
  },
};

const defaultContent = {
  
  title: "AI Executive Summary",
  description:
    "3D Magic Copilot is analyzing the current ERP workspace and preparing personalized insights.",
  metrics: [],
};

const SummaryPanel = ({ module }) => {
  const content = useMemo(
    () => moduleContent[module] || defaultContent,
    [module]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-red-100 bg-white p-7 shadow-lg"
    >
      <div className="mb-3 inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-700">
  Executive Summary
</div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          {content.title}
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          {content.description}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {content.metrics.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              whileHover={{
                y: -4,
                scale: 1.02,
              }}
              key={item.title}
              className="
rounded-2xl
border
border-red-100
bg-red-50/40
p-5
transition-all
duration-300
hover:border-red-300
hover:bg-red-100/50
hover:shadow-md
"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl border border-red-200 bg-red-100 p-3">
                  <Icon
                    size={24}
                    className="text-red-700"
                  />
                </div>

                {item.positive ? (
                  <TrendingUp
                    className="text-green-600"
                    size={18}
                  />
                ) : (
                  <TrendingDown
                    className="text-red-600"
                    size={18}
                  />
                )}
              </div>

              <h3 className="mt-6 text-sm text-slate-500">
                {item.title}
              </h3>

              <div className="mt-2 text-3xl font-bold text-slate-800">
                {item.value}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SummaryPanel;