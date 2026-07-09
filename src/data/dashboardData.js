import {
  Package,
  Factory,
  ShieldCheck,
  Wallet,
  Users,
  FolderKanban,
  ClipboardList,
  Building2,
} from "lucide-react";

export const dashboardKPI = [
  {
    title: "Production Orders",
    value: "124",
    color: "green",
    icon: Factory,
  },
  {
    title: "Inventory Value",
    value: "₹8.6 Cr",
    color: "blue",
    icon: Package,
  },
  {
    title: "Quality Score",
    value: "98.2%",
    color: "purple",
    icon: ShieldCheck,
  },
  {
    title: "Revenue",
    value: "₹18.4 Cr",
    color: "indigo",
    icon: Wallet,
  },
  {
    title: "Employees",
    value: "284",
    color: "yellow",
    icon: Users,
  },
  {
    title: "Projects",
    value: "36",
    color: "red",
    icon: FolderKanban,
  },
  {
    title: "Approvals",
    value: "18",
    color: "orange",
    icon: ClipboardList,
  },
  {
    title: "Plants",
    value: "3",
    color: "cyan",
    icon: Building2,
  },
];

export const quickAccess = [
  "CRM",
  "Inventory",
  "Manufacturing",
  "Production Planning",
  "BOM",
  "Quality",
  "Accounts",
  "HR",
];