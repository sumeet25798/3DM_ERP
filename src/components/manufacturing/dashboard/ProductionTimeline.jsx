import {
ResponsiveContainer,
LineChart,
Line,
CartesianGrid,
XAxis,
YAxis,
Tooltip,
} from "recharts";

import { productionTimeline } from "../../../data/manufacturingData";

export default function ProductionTimeline(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">
Production Timeline
</h2>

<p className="text-gray-500 text-sm">
Monthly production trend
</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<LineChart data={productionTimeline}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="orders"
stroke="#991B1B"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</div>

);

}