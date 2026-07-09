import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const pageOne = [
  {
    name: "Dashboard",
    path: "/quality",
  },
  {
    name: "Inspection Plan",
    path: "/quality/inspection-plan",
  },
  {
    name: "IQC",
    path: "/quality/iqc",
  },
  {
    name: "IPQC",
    path: "/quality/ipqc",
  },
  {
    name: "FQC",
    path: "/quality/fqc",
  },
  {
    name: "PDI",
    path: "/quality/pdi",
  },

  {
    name: "NCR",
    path: "/quality/ncr",
  },
  {
    name: "CAPA",
    path: "/quality/capa",
  },
  {
    name: "Supplier Quality",
    path: "/quality/supplier",
  },
  {
    name: "Complaints",
    path: "/quality/complaints",
  },

  {
    name: "Calibration",
    path: "/quality/calibration",
  },
];

const pageTwo = [
  {
    name: "Reports",
    path: "/quality/reports",
  },
  {
    name: "Analytics",
    path: "/quality/analytics",
  },
  {
    name: "Settings",
    path: "/quality/settings",
  },
];

export default function QualityNavbar() {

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

          {links.map((link)=>(

            <NavLink
              key={link.name}
              to={link.path}
              className={({isActive}) =>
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

        {page===1 && (

          <button
            onClick={()=>setPage(2)}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronRight size={20}/>
          </button>

        )}

      </div>

    </div>

  );

}