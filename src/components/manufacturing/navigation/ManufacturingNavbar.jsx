import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const pageOne = [
  {
    name: "Dashboard",
    path: "/manufacturing",
  },
  {
    name: "Production Orders",
    path: "/manufacturing/production-orders",
  },
  {
    name: "Work Orders",
    path: "/manufacturing/work-orders",
  },
  {
    name: "Work Centers",
    path: "/manufacturing/work-centers",
  },
  {
    name: "Machines",
    path: "/manufacturing/machines",
  },
  {
    name: "Shop Floor",
    path: "/manufacturing/shop-floor",
  },
  {
    name: "Production Planning",
    path: "/manufacturing/planning",
  },
  {
    name: "Material Planning",
    path: "/manufacturing/material-planning",
  },
];

const pageTwo = [
  {
    name: "Assembly",
    path: "/manufacturing/assembly",
  },
  {
    name: "Production Costing",
    path: "/manufacturing/costing",
  },
  {
    name: "Reports",
    path: "/manufacturing/reports",
  },
  {
    name: "Analytics",
    path: "/manufacturing/analytics",
  },
  {
    name: "Settings",
    path: "/manufacturing/settings",
  },
];

export default function ManufacturingNavbar() {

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
            <ChevronLeft size={20}/>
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
            <ChevronRight size={20}/>
          </button>

        )}

      </div>

    </div>

  );

}