import {
  PhoneCall,
  CalendarDays,
  Video,
  MessageCircle,
} from "lucide-react";

import { followups } from "../../data/crmData";

export default function FollowupCalendar() {

  const icon = (type) => {
    switch (type) {
      case "Call":
        return <PhoneCall size={18} className="text-blue-600" />;

      case "Meeting":
        return <CalendarDays size={18} className="text-green-600" />;

      case "Video Call":
        return <Video size={18} className="text-purple-600" />;

      default:
        return <MessageCircle size={18} className="text-emerald-600" />;
    }
  };

  const badge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Today's Follow-ups
          </h2>

          <p className="text-gray-500 text-sm">
            Daily Planner
          </p>

        </div>

        <button className="text-red-700 font-semibold">
          View Calendar
        </button>

      </div>

      <div className="space-y-4">

        {followups.map((item) => (

          <div
            key={item.id}
            className="flex justify-between items-center border rounded-xl p-4 hover:bg-gray-50 transition"
          >

            <div className="flex items-center gap-4">

              <div className="bg-gray-100 p-3 rounded-full">

                {icon(item.type)}

              </div>

              <div>

                <h3 className="font-semibold">

                  {item.company}

                </h3>

                <p className="text-gray-500 text-sm">

                  {item.person}

                </p>

                <p className="text-gray-400 text-sm">

                  {item.type}

                </p>

              </div>

            </div>

            <div className="text-right">

              <p className="font-semibold">

                {item.time}

              </p>

              <span
                className={`px-3 py-1 rounded-full text-sm ${badge(
                  item.status
                )}`}
              >
                {item.status}
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}