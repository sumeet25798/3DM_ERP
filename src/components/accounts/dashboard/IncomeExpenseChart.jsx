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

import { incomeExpense } from "../../../data/accountsData";

export default function IncomeExpenseChart(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">

Income vs Expense

</h2>

<p className="text-gray-500 text-sm">

Monthly financial comparison

</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<AreaChart data={incomeExpense}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Area
type="monotone"
dataKey="income"
stroke="#16A34A"
fill="#DCFCE7"
strokeWidth={3}
/>

<Area
type="monotone"
dataKey="expense"
stroke="#991B1B"
fill="#FEE2E2"
strokeWidth={3}
/>

</AreaChart>

</ResponsiveContainer>

</div>

);

}