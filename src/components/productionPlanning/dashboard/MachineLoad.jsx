import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { machineLoad } from "../../../data/productionPlanningData";

export default function MachineLoad() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Machine Load
        </h2>

        <p className="text-gray-500 text-sm">
          Machine utilization
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart data={machineLoad}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="machine"/>

          <YAxis/>

          <Tooltip/>

          <Bar
            dataKey="load"
            fill="#991B1B"
            radius={[6,6,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}