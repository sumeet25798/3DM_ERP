import { AlertTriangle } from "lucide-react";

import { materialShortage } from "../../../data/productionPlanningData";

export default function MaterialShortageTable() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">

        Material Shortage

      </h2>

      <p className="text-gray-500 text-sm mb-6">

        Critical material availability

      </p>

      <div className="space-y-4">

        {materialShortage.map((item,index)=>(

          <div
            key={index}
            className="border rounded-xl p-4 hover:shadow transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-semibold">

                  {item.material}

                </h3>

                <p className="text-gray-500 text-sm">

                  Required : {item.required}

                </p>

              </div>

              <AlertTriangle
                className="text-yellow-600"
              />

            </div>

            <div className="mt-4">

              <div className="flex justify-between text-sm mb-1">

                <span>

                  Available

                </span>

                <span>

                  {item.available}

                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">

                <div
                  className="bg-red-700 h-2 rounded-full"
                  style={{
                    width: `${(item.available/item.required)*100}%`,
                  }}
                />

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}