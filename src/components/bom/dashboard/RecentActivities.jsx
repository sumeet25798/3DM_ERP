import {
  FilePlus,
  RefreshCw,
  CheckCircle,
  Clock,
} from "lucide-react";

const activities = [
  {
    icon: FilePlus,
    title: "New BOM Created",
    desc: "EV Loader BOM-1028",
    time: "5 mins ago",
  },
  {
    icon: RefreshCw,
    title: "Revision Updated",
    desc: "Battery Pack Rev D",
    time: "18 mins ago",
  },
  {
    icon: CheckCircle,
    title: "BOM Approved",
    desc: "Motor Assembly",
    time: "1 hour ago",
  },
  {
    icon: Clock,
    title: "Approval Pending",
    desc: "Prototype Chassis",
    time: "2 hours ago",
  },
];

export default function RecentActivities() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">
        Recent Activities
      </h2>

      <p className="text-gray-500 text-sm mb-6">
        Latest BOM updates
      </p>

      <div className="space-y-5">

        {activities.map((item, index) => {

          const Icon = item.icon;

          return (

            <div
              key={index}
              className="flex items-start gap-4"
            >

              <div className="bg-red-100 p-3 rounded-xl">

                <Icon
                  size={20}
                  className="text-red-700"
                />

              </div>

              <div className="flex-1">

                <h3 className="font-semibold">

                  {item.title}

                </h3>

                <p className="text-sm text-gray-500">

                  {item.desc}

                </p>

              </div>

              <span className="text-xs text-gray-400">

                {item.time}

              </span>

            </div>

          );
        })}

      </div>

    </div>
  );
}