import {
ResponsiveContainer,
LineChart,
Line,
CartesianGrid,
XAxis,
YAxis,
Tooltip,
} from "recharts";

import { cashFlow } from "../../../data/accountsData";

export default function CashFlowChart(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="mb-6">

<h2 className="text-2xl font-bold">

Cash Flow

</h2>

<p className="text-gray-500 text-sm">

Monthly cash movement

</p>

</div>

<ResponsiveContainer width="100%" height={320}>

<LineChart data={cashFlow}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="cash"
stroke="#991B1B"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</div>

);

}