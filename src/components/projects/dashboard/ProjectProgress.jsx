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

import { projectProgress } from "../../../data/projectsData";

export default function ProjectProgress(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">

Project Progress

</h2>

<p className="text-gray-500 text-sm">

Planned vs Actual Progress

</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<AreaChart data={projectProgress}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Area
type="monotone"
dataKey="planned"
stroke="#2563EB"
fill="#DBEAFE"
strokeWidth={3}
/>

<Area
type="monotone"
dataKey="actual"
stroke="#991B1B"
fill="#FEE2E2"
strokeWidth={3}
/>

</AreaChart>

</ResponsiveContainer>

</div>

);

} 