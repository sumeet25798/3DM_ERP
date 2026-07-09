import {
  Factory,
  Truck,
  Users,
  AlertTriangle,
  Brain,
} from "lucide-react";

export default function BusinessStatusBar() {

  return (

    <div className="bg-white rounded-2xl shadow border p-5">

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">

        <div className="flex items-center gap-3">

          <Factory className="text-green-600"/>

          <div>

            <p className="text-sm text-gray-500">

              Plant Status

            </p>

            <h3 className="font-bold text-green-600">

              Operational

            </h3>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <Truck className="text-blue-600"/>

          <div>

            <p className="text-sm text-gray-500">

              Dispatch Today

            </p>

            <h3 className="font-bold">

              18 Orders

            </h3>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <Users className="text-purple-600"/>

          <div>

            <p className="text-sm text-gray-500">

              Online Users

            </p>

            <h3 className="font-bold">

              74

            </h3>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <AlertTriangle className="text-red-600"/>

          <div>

            <p className="text-sm text-gray-500">

              Critical Alerts

            </p>

            <h3 className="font-bold text-red-600">

              2

            </h3>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <Brain className="text-indigo-600"/>

          <div>

            <p className="text-sm text-gray-500">

              AI Health Score

            </p>

            <h3 className="font-bold text-indigo-600">

              96%

            </h3>

          </div>

        </div>

      </div>

    </div>

  );

}