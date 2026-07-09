import { menuItems } from "../../data/sidebarData";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-72 h-screen bg-[#6A0E0E] text-white fixed left-0 top-0 flex flex-col">

      {/* Logo Section (Fixed) */}
      <div className="p-5 border-b border-[#7c1b1b]">

        <div className="flex items-center gap-3">

          <img
            src="/logo.png"
            alt="3D Magic"
            className="w-12 h-12 object-contain"
          />

          <div>
            <h1 className="text-2xl font-bold">
              3D Magic
            </h1>

            <p className="text-sm text-red-200">
              ERP System
            </p>
          </div>

        </div>

      </div>

      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2 scrollbar-hide">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-[#4A0E0E] "
                    : "hover:bg-[#4A0E0E] "
                }`
              }
            >
              <Icon size={20} />

              <span className="text-lg">
                {item.name}
              </span>

            </NavLink>
          );
        })}

      </div>

    </div>
  );
};

export default Sidebar;