export const planningKPI = [
  {
    title: "Today's Target",
    value: 180,
    color: "green",
  },
  {
    title: "Running Plans",
    value: 24,
    color: "blue",
  },
  {
    title: "Machine Load",
    value: "86%",
    color: "purple",
  },
  {
    title: "Material Shortage",
    value: 7,
    color: "yellow",
  },
  {
    title: "Capacity",
    value: "91%",
    color: "indigo",
  },
  {
    title: "Dispatch Due",
    value: 12,
    color: "red",
  },
];

export const dailyProductionPlan = [
  { day: "Mon", plans: 28 },
  { day: "Tue", plans: 35 },
  { day: "Wed", plans: 31 },
  { day: "Thu", plans: 40 },
  { day: "Fri", plans: 37 },
  { day: "Sat", plans: 45 },
];

export const weeklyProductionPlan = [
  { week: "W1", quantity: 180 },
  { week: "W2", quantity: 210 },
  { week: "W3", quantity: 240 },
  { week: "W4", quantity: 265 },
];

export const machineLoad = [
  { machine: "Router", load: 88 },
  { machine: "CNC", load: 94 },
  { machine: "Laser", load: 82 },
  { machine: "Robot", load: 91 },
  { machine: "Assembly", load: 76 },
];

export const departmentCapacity = [
  { name: "Assembly", value: 34 },
  { name: "Welding", value: 24 },
  { name: "Paint", value: 18 },
  { name: "Testing", value: 14 },
  { name: "Others", value: 10 },
];

export const todayPlans = [
  {
    plan: "PP-1025",
    product: "EV Loader",
    qty: 25,
    status: "Running",
  },
  {
    plan: "PP-1026",
    product: "Battery Pack",
    qty: 40,
    status: "Pending",
  },
  {
    plan: "PP-1027",
    product: "Motor Assembly",
    qty: 18,
    status: "Completed",
  },
];

export const materialShortage = [
  {
    material: "Steel Sheet",
    required: 120,
    available: 80,
  },
  {
    material: "Battery Cells",
    required: 300,
    available: 220,
  },
  {
    material: "Copper Wire",
    required: 500,
    available: 460,
  },
];