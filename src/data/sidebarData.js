import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  Factory,
  ClipboardList,
  Layers3,
  ShieldCheck,
  Wallet,
  FolderKanban,
  Headset,
  UserCog,
  Monitor,
  FileText,
} from "lucide-react";

export const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    name: "CRM",
    icon: Users,
    path: "/crm",
  },

  // {
  //   name: "Sales",
  //   icon: ShoppingCart,
  //   path: "/sales",
  // },

  {
    name: "Inventory",
    icon: Package,
    path: "/inventory",
  },

  {
    name: "Manufacturing",
    icon: Factory,
    path: "/manufacturing",
  },

  {
    name: "Production Planning",
    icon: ClipboardList,
    path: "/production-planning",
  },

  {
    name: "BOM",
    icon: Layers3,
    path: "/bom",
  },

  {
    name: "Quality",
    icon: ShieldCheck,
    path: "/quality",
  },

  {
    name: "Accounts",
    icon: Wallet,
    path: "/accounts",
  },

  {
    name: "Projects",
    icon: FolderKanban,
    path: "/projects",
  },

  {
    name: "Service",
    icon: Headset,
    path: "/service",
  },

  {
    name: "HR & Payroll",
    icon: UserCog,
    path: "/hr",
  },

  {
    name: "Assets",
    icon: Monitor,
    path: "/assets",
  },

  {
    name: "Documents",
    icon: FileText,
    path: "/documents",
  },
];