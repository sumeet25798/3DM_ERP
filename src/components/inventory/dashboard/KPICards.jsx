import React from "react";
import {
  IndianRupee,
  Package,
  AlertTriangle,
  PackageX,
  ArrowDownCircle,
  ArrowUpCircle,
  FileCheck,
  ClipboardList,
  Lock,
  ShieldAlert,
  Clock3,
  Zap,
} from "lucide-react";

// import {
//   lowStockItems,
//   todaysTransactions,
//   warehouses,
// } from "../../../data/inventoryData";

import { calculateInventoryStats } from "../../../utils/inventoryDashboard";

const KPICards = ({
  items,
  warehouses,
  transactions,
}) => {
const stats = calculateInventoryStats(
  items,
  warehouses,
  transactions
);

  const cards = [
    {
      title: "Inventory Value",
      value: `₹${stats.inventoryValue.toLocaleString()}`,
      icon: IndianRupee,
      bg: "bg-blue-100",
      color: "text-blue-600",
    },
    {
      title: "Total Stock Items",
      value: stats.totalItems,
      icon: Package,
      bg: "bg-green-100",
      color: "text-green-600",
    },
    {
      title: "Low Stock Items",
      value: stats.lowStock,
      icon: AlertTriangle,
      bg: "bg-red-100",
      color: "text-red-600",
    },
    {
      title: "Out Of Stock",
      value: stats.outOfStock,
      icon: PackageX,
      bg: "bg-orange-100",
      color: "text-orange-600",
    },
    {
      title: "Incoming Materials",
      value: stats.incomingMaterials,
      icon: ArrowDownCircle,
      bg: "bg-cyan-100",
      color: "text-cyan-600",
    },
    {
      title: "Outgoing Materials",
      value: stats.outgoingMaterials,
      icon: ArrowUpCircle,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      title: "Today's GRN",
      value: stats.todaysGRN,
      icon: FileCheck,
      bg: "bg-emerald-100",
      color: "text-emerald-600",
    },
    {
      title: "Pending PO",
      value: stats.pendingPO,
      icon: ClipboardList,
      bg: "bg-yellow-100",
      color: "text-yellow-600",
    },
    {
      title: "Reserved Stock",
      value: stats.reservedStock,
      icon: Lock,
      bg: "bg-indigo-100",
      color: "text-indigo-600",
    },
    {
      title: "Damaged Stock",
      value: stats.damagedStock,
      icon: ShieldAlert,
      bg: "bg-rose-100",
      color: "text-rose-600",
    },
    {
      title: "Slow Moving",
      value: stats.slowMoving,
      icon: Clock3,
      bg: "bg-gray-100",
      color: "text-gray-600",
    },
    {
      title: "Fast Moving",
      value: stats.fastMoving,
      icon: Zap,
      bg: "bg-lime-100",
      color: "text-lime-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">{card.title}</p>

                <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
              </div>

              <div
                className={`${card.bg} ${card.color} p-4 rounded-xl`}
              >
                <Icon size={28} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPICards;