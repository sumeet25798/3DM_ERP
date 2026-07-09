import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", Target: 80, Produced: 75 },
  { month: "Feb", Target: 95, Produced: 91 },
  { month: "Mar", Target: 110, Produced: 106 },
  { month: "Apr", Target: 120, Produced: 115 },
  { month: "May", Target: 135, Produced: 132 },
  { month: "Jun", Target: 150, Produced: 148 },
];

export default function ProductionTargetChart() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">

          Production vs Target

        </h2>

        <p className="text-gray-500">

          Monthly production performance

        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={data}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="month"/>

          <YAxis/>

          <Tooltip/>

          <Legend/>

          <Area
            dataKey="Target"
            stroke="#2563EB"
            fill="#DBEAFE"
            strokeWidth={3}
          />

          <Area
            dataKey="Produced"
            stroke="#991B1B"
            fill="#FEE2E2"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}