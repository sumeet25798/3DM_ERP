import {
  Clock3,
  AlertTriangle,
} from "lucide-react";

import { pendingTasks } from "../../../data/projectsData";

export default function PendingTasks() {

  const color = (priority) => {

    switch(priority){

      case "High":
        return "bg-red-100 text-red-700";

      case "Medium":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-green-100 text-green-700";

    }

  }

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">

        Pending Tasks

      </h2>

      <p className="text-gray-500 mb-6">

        Tasks requiring attention

      </p>

      <div className="space-y-4">

        {pendingTasks.map((task,index)=>(

          <div
            key={index}
            className="border rounded-xl p-4 hover:shadow transition"
          >

            <div className="flex justify-between">

              <div>

                <h3 className="font-semibold">

                  {task.task}

                </h3>

              </div>

              <Clock3 className="text-red-700"/>

            </div>

            <span className={`mt-4 inline-flex px-3 py-1 rounded-full text-sm font-medium ${color(task.priority)}`}>

              {task.priority}

            </span>

          </div>

        ))}

      </div>

    </div>

  );

}