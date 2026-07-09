import { Bell } from "lucide-react";
import { useState } from "react";

export default function NotificationBell() {

  const [open, setOpen] = useState(false);

  return (

    <div className="relative">

      {/* Notification Button */}

      <button
        onClick={() => setOpen(!open)}
        className="
          relative
          w-12
          h-12
          bg-white
          border
          rounded-xl
          shadow-sm
          hover:shadow-md
          hover:bg-gray-50
          transition-all
          duration-200
          flex
          items-center
          justify-center
        "
      >

        <Bell
          size={22}
          className="text-gray-700"
        />

        {/* Badge */}

        <span
          className="
            absolute
            -top-1
            -right-1
            w-5
            h-5
            rounded-full
            bg-red-600
            text-white
            text-[11px]
            font-semibold
            flex
            items-center
            justify-center
            ring-2
            ring-white
          "
        >
          3
        </span>

      </button>

      {/* Dropdown */}

      {open && (

        <div
          className="
            absolute
            right-0
            mt-3
            w-80
            bg-white
            rounded-2xl
            shadow-xl
            border
            overflow-hidden
            z-50
          "
        >

          <div className="px-5 py-4 border-b">

            <h3 className="font-bold text-lg">

              Notifications

            </h3>

            <p className="text-sm text-gray-500">

              You have 3 unread notifications

            </p>

          </div>

          <div className="divide-y">

            <div className="p-4 hover:bg-gray-50 cursor-pointer">

              <p className="font-medium">

                Production Plan Approved

              </p>

              <span className="text-xs text-gray-500">

                5 minutes ago

              </span>

            </div>

            <div className="p-4 hover:bg-gray-50 cursor-pointer">

              <p className="font-medium">

                Inventory below reorder level

              </p>

              <span className="text-xs text-gray-500">

                18 minutes ago

              </span>

            </div>

            <div className="p-4 hover:bg-gray-50 cursor-pointer">

              <p className="font-medium">

                Vendor payment pending approval

              </p>

              <span className="text-xs text-gray-500">

                1 hour ago

              </span>

            </div>

          </div>

          <button
            className="
              w-full
              py-3
              border-t
              text-red-700
              font-semibold
              hover:bg-red-50
            "
          >
            View All Notifications
          </button>

        </div>

      )}

    </div>

  );

}