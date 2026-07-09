import {
  Search,
  Bell,
  UserCircle,
  Building2,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NotificationBell from "../../pages/NotificationBell";



const Header = () => {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  return (
    <div className="h-20 bg-white border-b flex items-center justify-between px-8 shadow-sm">
      
      {/* Search Bar */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search..."
          className="
            w-80
            pl-11
            pr-4
            py-3
            border
            rounded-xl
            outline-none
            focus:ring-2
            focus:ring-red-200
          "
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Company Selector */}
        <div className="flex items-center gap-2 border rounded-xl px-4 py-3">
          <Building2 size={18} />

          <select className="outline-none bg-transparent cursor-pointer">
            <option>3D Magic</option>
            <option>Dawki Mobility</option>
            <option>Company 3</option>
          </select>
        </div>

        {/* Notifications */}
        {/* <div className="relative cursor-pointer">
          <Bell size={24} />

          <span
            className="
              absolute
              -top-2
              -right-2
              bg-red-600
              text-white
              text-xs
              w-5
              h-5
              rounded-full
              flex
              items-center
              justify-center
            "
          >
            3
          </span>
        </div> */}

        <NotificationBell />

        {/* User Profile */}
        <div
  className="relative cursor-pointer"
  onClick={() => setShowProfile(!showProfile)}
>
          <UserCircle
            size={36}
            className="text-red-700"
          />

          {showProfile && (
  <div className="absolute right-0 top-14 w-72 bg-white rounded-2xl shadow-xl border z-50">

    <div className="p-5 border-b">

      <h2 className="font-bold text-lg">
        Lakshya Gupta
      </h2>

      <p className="text-gray-500">
        Software Development Intern
      </p>

      <p className="text-gray-400 text-sm">
        lakshya@3dmagic.com
      </p>

    </div>

    <div className="py-2">

      <button className="w-full text-left px-5 py-3 hover:bg-gray-100">
        My Profile
      </button>

      <button className="w-full text-left px-5 py-3 hover:bg-gray-100">
        Settings
      </button>

      <button className="w-full text-left px-5 py-3 hover:bg-gray-100">
        Change Password
      </button>

      <button className="w-full text-left px-5 py-3 hover:bg-gray-100">
        Help & Support
      </button>

    </div>

    <div className="border-t">

    <button
  onClick={() => navigate("/")}
  className="w-full text-left px-5 py-3 text-red-600 hover:bg-red-50"
>
  Logout
</button>

    </div>

  </div>
)}

        </div>

      </div>
    </div>
  );
};

export default Header;