export const bomKPI = [
  {
    title: "Total BOMs",
    value: 248,
    color: "blue",
  },
  {
    title: "Active BOMs",
    value: 189,
    color: "green",
  },
  {
    title: "Pending Approval",
    value: 14,
    color: "yellow",
  },
  {
    title: "Cost Changes",
    value: 27,
    color: "purple",
  },
  {
    title: "Revision Alerts",
    value: 9,
    color: "red",
  },
];

export const bomByProduct = [
  { product: "EV Loader", bom: 48 },
  { product: "EV Car", bom: 36 },
  { product: "Forklift", bom: 28 },
  { product: "Battery", bom: 18 },
];

export const revisionTrend = [
  { month: "Jan", revisions: 8 },
  { month: "Feb", revisions: 11 },
  { month: "Mar", revisions: 14 },
  { month: "Apr", revisions: 10 },
  { month: "May", revisions: 16 },
  { month: "Jun", revisions: 19 },
];

export const componentCost = [
  { name: "Steel", value: 38 },
  { name: "Electronics", value: 24 },
  { name: "Battery", value: 18 },
  { name: "Hydraulics", value: 12 },
  { name: "Others", value: 8 },
];

export const materialConsumption = [
  { month: "Jan", consumption: 180 },
  { month: "Feb", consumption: 220 },
  { month: "Mar", consumption: 210 },
  { month: "Apr", consumption: 260 },
  { month: "May", consumption: 280 },
  { month: "Jun", consumption: 320 },
];

export const recentBOMs = [
  {
    code: "BOM-1001",
    product: "EV Loader",
    revision: "Rev C",
    status: "Approved",
  },
  {
    code: "BOM-1002",
    product: "Battery Pack",
    revision: "Rev A",
    status: "Pending",
  },
  {
    code: "BOM-1003",
    product: "Hydraulic Unit",
    revision: "Rev B",
    status: "Approved",
  },
];

export const pendingApproval = [
  {
    code: "BOM-1040",
    product: "EV Chassis",
    requestedBy: "Rahul",
    date: "12 Jul 2026",
  },
  {
    code: "BOM-1041",
    product: "Motor Assembly",
    requestedBy: "Akash",
    date: "13 Jul 2026",
  },
];