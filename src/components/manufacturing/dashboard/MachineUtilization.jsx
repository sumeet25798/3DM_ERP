import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { machineUtilization } from "../../../data/manufacturingData";

export default function MachineUtilization() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Machine Utilization
        </h2>

        <p className="text-gray-500 text-sm">
          Utilization by machine
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart data={machineUtilization}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="machine" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="utilization"
            fill="#991B1B"
            radius={[6,6,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}