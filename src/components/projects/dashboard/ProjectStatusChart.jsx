import {
ResponsiveContainer,
PieChart,
Pie,
Cell,
Tooltip,
Legend,
} from "recharts";

import { projectStatus } from "../../../data/projectsData";

const COLORS=[
"#16A34A",
"#2563EB",
"#F59E0B",
"#DC2626",
];

export default function ProjectStatusChart(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">

Project Status

</h2>

<p className="text-gray-500 text-sm">

Project distribution by status

</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<PieChart>

<Pie
data={projectStatus}
dataKey="value"
nameKey="name"
outerRadius={100}
label
>

{projectStatus.map((item,index)=>(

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