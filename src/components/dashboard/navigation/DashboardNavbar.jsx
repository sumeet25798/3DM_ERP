import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const pageOne = [
  {
    name: "Overview",
    path: "/dashboard",
  },
  {
    name: "CRM",
    path: "/crm",
  },
    {
    name: "Inventory",
    path: "/inventory",
  },
  {
    name: "Manufacturing",
    path: "/manufacturing",
  },
    {
    name: "ProductionPlanning",
    path: "/production-planning",
  },
    {
    name: "BOM",
    path: "/bom",
  },
     {
    name: "Quality",
    path: "/quality",
  },
  {
    name: "Finance",
    path: "/accounts",
  },
  {
    name: "Sales",
    path: "/sales",
  },
 
  {
    name: "Projects",
    path: "/projects",
  },
  {
    name: "HR",
    path: "/hr",
  },

];

const pageTwo = [
  {
    name: "Analytics",
    path: "/analytics",
  },
  {
    name: "Reports",
    path: "/reports",
  },
];

export default function DashboardNavbar() {

  const [page, setPage] = useState(1);

  const links = page === 1 ? pageOne : pageTwo;

  return (

    <div className="bg-white rounded-2xl shadow border p-3">

      <div className="flex items-center gap-3">

        {page === 2 && (

          <button
            onClick={() => setPage(1)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <ChevronLeft size={20}/>
          </button>

        )}

        <div className="flex gap-3 overflow-x-auto scrollbar-hide flex-1">

          {links.map((link)=>(

            <NavLink
              key={link.name}
              to={link.path}
              className={({isActive})=>
                `whitespace-nowrap px-5 py-2 rounded-xl font-medium transition-all ${
                  isActive
                  ? "bg-red-700 text-white shadow"
                  : "bg-gray-100 hover:bg-red-50 hover:text-red-700"
                }`
              }
            >
              {link.name}
            </NavLink>

          ))}

        </div>

        {page===1 && (

          <button
            onClick={()=>setPage(2)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <ChevronRight size={20}/>
          </button>

        )}

      </div>

    </div>

  );

}