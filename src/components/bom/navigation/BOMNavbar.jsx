import { NavLink } from "react-router-dom";
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";



const firstLinks = [
  {
    name: "Dashboard",
    path: "/bom",
  },
  {
    name: "BOM Master",
    path: "/bom/master",
  },
  {
    name: "EBOM",
    path: "/bom/ebom",
  },
  {
    name: "MBOM",
    path: "/bom/mbom",
  },
  {
    name: "Prototype BOM",
    path: "/bom/prototype",
  },
  {
    name: "Service BOM",
    path: "/bom/service",
  },
  {
    name: "Multi-Level BOM",
    path: "/bom/tree",
  },
  {
    name: "Revisions",
    path: "/bom/revisions",
  },
  
  {
    name: "Comparison",
    path: "/bom/comparison",
  },
];

const secondLinks = [
  {
    name: "Component Library",
    path: "/bom/components",
  },
  {
    name: "Cost Roll-up",
    path: "/bom/costing",
  },
  {
    name: "Reports",
    path: "/bom/reports",
  },
  {
    name: "Analytics",
    path: "/bom/analytics",
  },
  {
    name: "Settings",
    path: "/bom/settings",
  },
];

export default function BOMNavbar() {

const [page, setPage] = useState(1);

const links = page === 1 ? firstLinks : secondLinks;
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