import { Users } from "lucide-react";

const resources = [
  { name: "Engineering", value: 92 },
  { name: "Manufacturing", value: 78 },
  { name: "Software", value: 65 },
  { name: "Quality", value: 84 },
];

export default function ResourceAllocation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">

        Resource Allocation

      </h2>

      <div className="space-y-5">

        {resources.map((item) => (

          <div key={item.name}>

            <div className="flex justify-between mb-2">

              <div className="flex items-center gap-2">

                <Users size={18} />

                <span className="font-medium">

                  {item.name}

                </span>

              </div>

              <span className="font-bold">

                {item.value}%

              </span>

            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">

              <div
                className="bg-red-700 h-3 rounded-full"
                style={{ width: `${item.value}%` }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}