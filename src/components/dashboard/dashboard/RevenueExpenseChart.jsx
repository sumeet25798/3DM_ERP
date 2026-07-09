import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", Revenue: 40, Expense: 26 },
  { month: "Feb", Revenue: 48, Expense: 31 },
  { month: "Mar", Revenue: 56, Expense: 37 },
  { month: "Apr", Revenue: 63, Expense: 44 },
  { month: "May", Revenue: 72, Expense: 52 },
  { month: "Jun", Revenue: 80, Expense: 60 },
];

export default function RevenueExpenseChart() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">

          Revenue vs Expense

        </h2>

        <p className="text-gray-500">

          Financial overview

        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="month"/>

          <YAxis/>

          <Tooltip/>

          <Legend/>

          <Line
            dataKey="Revenue"
            stroke="#16A34A"
            strokeWidth={3}
          />

          <Line
            dataKey="Expense"
            stroke="#991B1B"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}