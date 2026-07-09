import { Cpu } from "lucide-react";

import { machineStatus } from "../../../data/manufacturingData";

export default function MachineStatus() {

  const color = (status) => {

    switch (status) {

      case "Running":
        return "bg-green-100 text-green-700";

      case "Idle":
        return "bg-yellow-100 text-yellow-700";

      case "Maintenance":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100";

    }

  };

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">

        Machine Status

      </h2>

      <p className="text-gray-500 text-sm mb-6">

        Live machine monitoring

      </p>

      <div className="space-y-4">

        {machineStatus.map((machine) => (

          <div
            key={machine.machine}
            className="border rounded-xl p-4 flex justify-between items-center hover:shadow transition"
          >

            <div className="flex items-center gap-3">

              <Cpu className="text-red-700"/>

              <div>

                <h3 className="font-semibold">

                  {machine.machine}

                </h3>

                <p className="text-gray-500 text-sm">

                  {machine.operator}

                </p>

              </div>

            </div>

            <span className={`px-3 py-1 rounded-full text-sm font-medium ${color(machine.status)}`}>

              {machine.status}

            </span>

          </div>

        ))}

      </div>

    </div>

  );

}