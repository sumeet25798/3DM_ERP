import {
  Package,
  AlertTriangle,
  Warehouse,
  ArrowLeftRight,
} from "lucide-react";

/* ===========================
   KPI CARDS
=========================== */

// export const inventoryCards = [
//   {
//     title: "Inventory Value",
//     value: "₹1.84 Cr",
//     icon: Package,
//     bg: "bg-blue-100",
//     color: "text-blue-600",
//   },

//   {
//     title: "Low Stock",
//     value: 14,
//     icon: AlertTriangle,
//     bg: "bg-red-100",
//     color: "text-red-600",
//   },

//   {
//     title: "Warehouses",
//     value: 5,
//     icon: Warehouse,
//     bg: "bg-green-100",
//     color: "text-green-600",
//   },

//   {
//     title: "Today's Transactions",
//     value: 32,
//     icon: ArrowLeftRight,
//     bg: "bg-purple-100",
//     color: "text-purple-600",
//   },
// ];

/* ===========================
   WAREHOUSE OVERVIEW
=========================== */

export const warehouseOverview = [
  {
    id: 1,
    name: "Pune Plant",
    manager: "Rahul Sharma",
    location: "Pune",
    capacity: 5000,
    occupied: 4100,
  },
  {
    id: 2,
    name: "Nighoje Plant",
    manager: "Amit Patel",
    location: "Nighoje",
    capacity: 4000,
    occupied: 2850,
  },
  {
    id: 3,
    name: "Prototype Store",
    manager: "Priya Singh",
    location: "Pune",
    capacity: 2500,
    occupied: 1150,
  },

];

/* ===========================
   INVENTORY VALUE CHART
=========================== */

export const inventoryChart = [
  { month: "Jan", value: 90 },

  { month: "Feb", value: 110 },

  { month: "Mar", value: 135 },

  { month: "Apr", value: 128 },

  { month: "May", value: 165 },

  { month: "Jun", value: 184 },
];

/* ===========================
   LOW STOCK ITEMS
=========================== */

export const lowStockItems = [
{
  id: "ITM001",

  item: "Steel Sheet",

  shortName: "SS-01",

  category: "Raw Material",

  subCategory: "Steel",

  brand: "Tata Steel",

  unit: "Kg",

  warehouse: "Pune Plant",

  qty: 12,

  minimumStock: 10,

  maximumStock: 200,

  reorderLevel: 30,

  purchasePrice: 950,

  sellingPrice: 1200,

  standardCost: 1000,

  reserved: false,

  damaged: false,

  movement: "Fast",

  openingStock: 100,

  openingValue: 95000,

  status: "Critical",
},

{
  id: "ITM002",

  item: "Steel Sheet",

  shortName: "SS-01",

  category: "Raw Material",

  subCategory: "Steel",

  brand: "Tata Steel",

  unit: "Kg",

  warehouse: "Mumbai Plant",

  qty: 12,

  minimumStock: 10,

  maximumStock: 200,

  reorderLevel: 30,

  purchasePrice: 950,

  sellingPrice: 1200,

  standardCost: 1000,

  reserved: false,

  damaged: false,

  movement: "Fast",

  openingStock: 100,

  openingValue: 95000,

  status: "Critical",
},

];

/* ===========================
   TODAY'S TRANSACTIONS
=========================== */

export const todaysTransactions = [
{
  id:"TR001",

  item:"Steel Sheet",

  type:"Purchase",

  qty:200,

  sourceWarehouse:"Vendor",

  destinationWarehouse:"Pune Plant",

  approvedBy:"Rahul",

  remarks:"Initial Purchase",

  time:"09:30",

  status:"Completed",
},

{
  id:"TR002",

  item:"Steel Sheet",

  type:"Purchase",

  qty:200,

  sourceWarehouse:"Vendor",

  destinationWarehouse:"Mumbai Plant",

  approvedBy:"Rahul",

  remarks:"Initial Purchase",

  time:"09:30",

  status:"Completed",
}
];

/* ===========================
   WAREHOUSE TABLE
=========================== */

export const warehouses = [
{
 id:1,

 name:"Pune Plant",

 manager:"Rahul",

 location:"Pune",

 capacity:5000,

 occupied:4100,

 available:900,

 temperature:"24°C",

 securityLevel:"High",

 gps:"18.5204,73.8567"
},

{
 id:2,

 name:"Mumbai Plant",

 manager:"Rahul",

 location:"Mumbai",

 capacity:5000,

 occupied:4100,

 available:900,

 temperature:"24°C",

 securityLevel:"High",

 gps:"18.5204,73.8567"
},

];


// stock movement data for the chart//
export const stockMovementData = [
  {
    month: "Jan",
    stockIn: 320,
    stockOut: 210,
  },
  {
    month: "Feb",
    stockIn: 420,
    stockOut: 280,
  },
  {
    month: "Mar",
    stockIn: 510,
    stockOut: 350,
  },
  {
    month: "Apr",
    stockIn: 470,
    stockOut: 390,
  },
  {
    month: "May",
    stockIn: 620,
    stockOut: 460,
  },
  {
    month: "Jun",
    stockIn: 710,
    stockOut: 530,
  },
];

/* ===========================
   WAREHOUSE WISE STOCK
=========================== */

export const warehouseWiseStock = [
  {
    warehouse: "Pune Plant",
    stock: 4100,
  },
  {
    warehouse: "Nighoje Plant",
    stock: 2850,
  },
  {
    warehouse: "Prototype Store",
    stock: 1150,
  },
  {
    warehouse: "Finished Goods",
    stock: 1900,
  },
];


/* ===========================
   CATEGORY WISE STOCK
=========================== */

export const categoryWiseStock = [
  {
    category: "Raw Material",
    stock: 3200,
  },
  {
    category: "Finished Goods",
    stock: 2400,
  },
  {
    category: "Consumables",
    stock: 850,
  },
  {
    category: "Spare Parts",
    stock: 1450,
  },
  {
    category: "Electrical",
    stock: 720,
  },
];

/* ===========================
   MONTHLY CONSUMPTION
=========================== */

export const monthlyConsumption = [
  { month: "Jan", consumption: 180 },
  { month: "Feb", consumption: 240 },
  { month: "Mar", consumption: 210 },
  { month: "Apr", consumption: 290 },
  { month: "May", consumption: 330 },
  { month: "Jun", consumption: 390 },
];

/* ===========================
   TOP PURCHASED ITEMS
=========================== */

export const topPurchasedItems = [
  {
    item: "Steel Sheet",
    quantity: 850,
  },
  {
    item: "Bearing Kit",
    quantity: 720,
  },
  {
    item: "Motor Assembly",
    quantity: 610,
  },
  {
    item: "Controller Unit",
    quantity: 520,
  },
  {
    item: "Plastic Cover",
    quantity: 430,
  },
];

/* ===========================
   TOP ISSUED ITEMS
=========================== */

export const topIssuedItems = [
  {
    item: "Steel Sheet",
    quantity: 680,
  },
  {
    item: "Bearing Kit",
    quantity: 590,
  },
  {
    item: "Controller Unit",
    quantity: 480,
  },
  {
    item: "Motor Assembly",
    quantity: 430,
  },
  {
    item: "Plastic Cover",
    quantity: 360,
  },
];

/* ===========================
   INVENTORY AGING
=========================== */

export const inventoryAging = [
  {
    period: "0-30 Days",
    value: 42,
  },
  {
    period: "31-60 Days",
    value: 28,
  },
  {
    period: "61-90 Days",
    value: 17,
  },
  {
    period: "90+ Days",
    value: 13,
  },
];

/* ===========================
   DEAD STOCK
=========================== */

export const deadStockItems = [
  {
    id: "ITM001",
    item: "Old Bearing Kit",
    warehouse: "Pune Plant",
    quantity: 120,
    lastMovement: "150 Days",
    value: "₹48,000",
  },
  {
    id: "ITM002",
    item: "Plastic Housing",
    warehouse: "Prototype Store",
    quantity: 75,
    lastMovement: "128 Days",
    value: "₹22,500",
  },
  {
    id: "ITM003",
    item: "Steel Bracket",
    warehouse: "Nighoje Plant",
    quantity: 45,
    lastMovement: "104 Days",
    value: "₹18,750",
  },
];

/* ===========================
   ABC ANALYSIS
=========================== */

export const abcAnalysis = [
  {
    category: "A",
    items: 18,
    value: 72,
  },
  {
    category: "B",
    items: 32,
    value: 20,
  },
  {
    category: "C",
    items: 50,
    value: 8,
  },
];

/* ===========================
   ITEM MASTER
=========================== */

export const itemMasterData = [
  {
    id: 1,
    itemCode: "ITM001",
    itemName: "Steel Sheet",
    category: "Raw Material",
    brand: "Tata Steel",
    warehouse: "Pune Plant",
    stock: 180,
    unit: "Kg",
    purchasePrice: 1200,
    sellingPrice: 1450,
    status: "Active",
  },
  {
    id: 2,
    itemCode: "ITM002",
    itemName: "Bearing Kit",
    category: "Spare Parts",
    brand: "SKF",
    warehouse: "Nighoje Plant",
    stock: 75,
    unit: "Nos",
    purchasePrice: 650,
    sellingPrice: 820,
    status: "Active",
  },
  {
    id: 3,
    itemCode: "ITM003",
    itemName: "Plastic Cover",
    category: "Consumables",
    brand: "3D Magic",
    warehouse: "Prototype Store",
    stock: 35,
    unit: "Nos",
    purchasePrice: 90,
    sellingPrice: 140,
    status: "Low Stock",
  },
  {
    id: 4,
    itemCode: "ITM004",
    itemName: "Motor Assembly",
    category: "Electrical",
    brand: "Bosch",
    warehouse: "Finished Goods",
    stock: 0,
    unit: "Nos",
    purchasePrice: 8500,
    sellingPrice: 9800,
    status: "Out of Stock",
  },
];