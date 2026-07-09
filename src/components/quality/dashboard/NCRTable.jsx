import { AlertTriangle } from "lucide-react";
import { openNCR } from "../../../data/qualityData";

export default function NCRTable() {

  const severityColor = (severity) => {

    switch (severity) {

      case "Critical":
        return "bg-red-100 text-red-700";

      case "High":
        return "bg-orange-100 text-orange-700";

      case "Medium":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";

    }

  };

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">

        Open NCRs

      </h2>

      <p className="text-gray-500 text-sm mb-6">

        Non-conformance reports awaiting action

      </p>

      <div className="space-y-4">

        {openNCR.map((item)=>(

          <div
            key={item.ncr}
            className="border rounded-xl p-4 hover:shadow transition"
          >

            <div className="flex justify-between">

              <div>

                <h3 className="font-semibold">

                  {item.ncr}

                </h3>

                <p className="text-gray-500 text-sm">

                  {item.product}

                </p>

              </div>

              <AlertTriangle
                className="text-red-600"
              />

            </div>

            <div className="mt-4">

              <span className={`px-3 py-1 rounded-full text-sm font-medium ${severityColor(item.severity)}`}>

                {item.severity}

              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}