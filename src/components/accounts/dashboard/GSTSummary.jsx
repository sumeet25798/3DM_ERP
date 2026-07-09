import {
ResponsiveContainer,
PieChart,
Pie,
Cell,
Tooltip,
Legend,
} from "recharts";

import { gstSummary } from "../../../data/accountsData";

const COLORS=[
"#16A34A",
"#2563EB",
"#F59E0B",
"#991B1B",
];

export default function GSTSummary(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">

GST Summary

</h2>

<p className="text-gray-500 text-sm">

Current GST distribution

</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<PieChart>

<Pie
data={gstSummary}
dataKey="value"
nameKey="name"
outerRadius={100}
label
>

{gstSummary.map((entry,index)=>(

<Cell
key={index}
fill={COLORS[index%COLORS.length]}
/>

))}

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>

);

}