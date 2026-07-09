import {
  Bell,
  FileCheck,
  PhoneCall,
  FolderKanban,
} from "lucide-react";

import { notifications } from "../../data/crmData";

const icons = {
  lead: <Bell className="text-blue-600" size={20} />,
  quotation: <FileCheck className="text-green-600" size={20} />,
  followup: <PhoneCall className="text-orange-600" size={20} />,
  project: <FolderKanban className="text-purple-600" size={20} />,
};

export default function Notifications() {
  return (
    <div className="bg-white rounded-2xl border shadow-md p-6">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold">
            Notifications
          </h2>

          <p className="text-gray-500 text-sm">
            Latest CRM notifications
          </p>
        </div>

        <Bell className="text-red-700" size={24} />

      </div>

      <div className="space-y-4">

        {notifications.map((item, index) => (

          <div
            key={index}
            className="flex items-start gap-4 p-4 border rounded-xl hover:bg-gray-50 transition"
          >

            <div className="bg-gray-100 p-3 rounded-full">

              {icons[item.type]}

            </div>

            <div className="flex-1">

              <div className="flex justify-between items-center">

                <h3 className="font-semibold">

                  {item.title}

                </h3>

                <span className="text-xs text-gray-400">

                  {item.time}

                </span>

              </div>

              <p className="text-gray-600 text-sm mt-1">

                {item.message}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}