import {
ResponsiveContainer,
BarChart,
Bar,
CartesianGrid,
XAxis,
YAxis,
Tooltip,
} from "recharts";

import { monthlyRevenue } from "../../../data/accountsData";

export default function MonthlyRevenue(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">

Monthly Revenue

</h2>

<p className="text-gray-500 text-sm">

Revenue generated each month

</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<BarChart data={monthlyRevenue}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Bar
dataKey="revenue"
fill="#991B1B"
radius={[6,6,0,0]}
/>

</BarChart>

</ResponsiveContainer>

</div>

);

}