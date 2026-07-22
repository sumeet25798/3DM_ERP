import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Package,
  Factory,
  DollarSign,
  Users,
  ClipboardCheck,
  Boxes,
} from "lucide-react";

const kpiData = {
  Dashboard: [
    {
      title: "Monthly Revenue",
      value: "₹24.8M",
      change: "+12.4%",
      positive: true,
      icon: DollarSign,
      progress: 82,
    },
    {
      title: "Production Efficiency",
      value: "94%",
      change: "+3.2%",
      positive: true,
      icon: Factory,
      progress: 94,
    },
    {
      title: "Business Health",
      value: "Excellent",
      change: "+8%",
      positive: true,
      icon: Activity,
      progress: 96,
    },
    {
      title: "Pending Approvals",
      value: "18",
      change: "-7%",
      positive: true,
      icon: ClipboardCheck,
      progress: 65,
    },
  ],

  Inventory: [
    {
      title: "Warehouse Usage",
      value: "78%",
      change: "+5%",
      positive: true,
      icon: Boxes,
      progress: 78,
    },
    {
      title: "Stock Accuracy",
      value: "98.4%",
      change: "+1.2%",
      positive: true,
      icon: Package,
      progress: 98,
    },
    {
      title: "Material Requests",
      value: "41",
      change: "+6",
      positive: false,
      icon: ClipboardCheck,
      progress: 55,
    },
    {
      title: "Inventory Value",
      value: "₹14.2M",
      change: "+4%",
      positive: true,
      icon: DollarSign,
      progress: 81,
    },
  ],

  Manufacturing: [
    {
      title: "Machine Utilization",
      value: "91%",
      change: "+4%",
      positive: true,
      icon: Factory,
      progress: 91,
    },
    {
      title: "Work Orders",
      value: "126",
      change: "+9",
      positive: true,
      icon: ClipboardCheck,
      progress: 73,
    },
    {
      title: "Efficiency",
      value: "96%",
      change: "+2%",
      positive: true,
      icon: Activity,
      progress: 96,
    },
    {
      title: "Rejected Parts",
      value: "1.8%",
      change: "-0.6%",
      positive: true,
      icon: Package,
      progress: 22,
    },
  ],

  CRM: [
    {
      title: "New Leads",
      value: "184",
      change: "+18%",
      positive: true,
      icon: Users,
      progress: 82,
    },
    {
      title: "Conversion",
      value: "32%",
      change: "+6%",
      positive: true,
      icon: TrendingUp,
      progress: 62,
    },
    {
      title: "Open Opportunities",
      value: "41",
      change: "+3",
      positive: true,
      icon: Activity,
      progress: 55,
    },
    {
      title: "Customer Satisfaction",
      value: "96%",
      change: "+2%",
      positive: true,
      icon: Users,
      progress: 96,
    },
  ],
};

const defaultKPIs = [
  {
    title: "AI Analysis",
    value: "Preparing...",
    change: "",
    positive: true,
    icon: Activity,
    progress: 70,
  },
];

const ProgressBar = ({ progress }) => (
  <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-red-100">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
      className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-600 to-red-500"
    />
  </div>
);

const KPICard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
      }}
     className="
rounded-2xl
border
border-red-100
bg-white
p-6
shadow-lg
transition-all
duration-300
hover:border-red-300
hover:shadow-xl
">
      <div className="flex items-center justify-between">
        <div className="rounded-xl border border-red-200 bg-red-50 p-3">
          <Icon className="text-red-700" size={24} />
        </div>

        <div
          className={`flex items-center gap-1 text-sm ${
            item.positive
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {item.positive ? (
            <TrendingUp size={16} />
          ) : (
            <TrendingDown size={16} />
          )}

          {item.change}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm text-slate-500">
          {item.title}
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-800">
          {item.value}
        </h2>

        <ProgressBar progress={item.progress} />
      </div>
    </motion.div>
  );
};

const KPIInsights = ({ module }) => {
  const data = useMemo(() => {
    return kpiData[module] || defaultKPIs;
  }, [module]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.2,
      }}
      className="space-y-5"
    >
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          KPI Insights
        </h2>

        <p className="mt-2 text-slate-600">
          AI-generated key performance indicators for the
          current ERP module.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {data.map((item) => (
          <KPICard
            key={item.title}
            item={item}
          />
        ))}
      </div>
    </motion.section>
  );
};

export default KPIInsights;