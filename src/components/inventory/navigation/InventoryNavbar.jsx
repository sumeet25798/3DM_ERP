import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const pageOne = [
  {
    name: "Dashboard",
    path: "/inventory",
  },
  {
    name: "Item Master",
    path: "/inventory/item-master",
  },
  {
    name: "Warehouse",
    path: "/inventory/warehouse",
  },
  {
    name: "Stock In",
    path: "/inventory/stock-in",
  },
  {
    name: "Stock Out",
    path: "/inventory/stock-out",
  },
  {
    name: "Transfer",
    path: "/inventory/stock-transfer",
  },
  {
    name: "Adjustment",
    path: "/inventory/stock-adjustment",
  },
  {
    name: "Reservation",
    path: "/inventory/stock-reservation",
  },
  {
    name: "GRN",
    path: "/inventory/grn",
  },
  {
    name: "Material Request",
    path: "/inventory/material-request",
  },
];

const pageTwo = [
  {
    name: "Material Issue",
    path: "/inventory/material-issue",
  },
  {
    name: "Material Return",
    path: "/inventory/material-return",
  },
  {
    name: "Inventory Count",
    path: "/inventory/inventory-count",
  },
  {
    name: "Reports",
    path: "/inventory/reports",
  },
  {
    name: "Settings",
    path: "/inventory/settings",
  },
];

export default function InventoryNavbar() {

  const [page, setPage] = useState(1);

  const links = page === 1 ? pageOne : pageTwo;

  return (

    <div className="bg-white rounded-2xl shadow border p-3 mb-6">

      <div className="flex items-center gap-3">

        {page === 2 && (

          <button
            onClick={() => setPage(1)}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >

            <ChevronLeft size={20} />

          </button>

        )}

        <div className="flex gap-3 overflow-x-auto scrollbar-hide flex-1">

          {links.map((link) => (

            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `whitespace-nowrap px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-red-700 text-white shadow"
                    : "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700"
                }`
              }
            >

              {link.name}

            </NavLink>

          ))}

        </div>

        {page === 1 && (

          <button
            onClick={() => setPage(2)}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >

            <ChevronRight size={20} />

          </button>

        )}

      </div>

    </div>

  );

}