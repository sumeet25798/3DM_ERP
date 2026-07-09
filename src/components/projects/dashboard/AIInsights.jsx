import {
Brain,
CheckCircle2,
} from "lucide-react";

const insights=[

"AI predicts Project Alpha will finish 3 days early.",

"Engineering team utilization reached 92%.",

"Two high-priority milestones are due this week.",

"Budget utilization remains within the planned limit.",

];

export default function AIInsights(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="flex items-center gap-3 mb-6">

<Brain
size={28}
className="text-red-700"
/>

<div>

<h2 className="text-2xl font-bold">

AI Project Insights

</h2>

<p className="text-gray-500 text-sm">

Smart project recommendations

</p>

</div>

</div>

<div className="space-y-4">

{insights.map((item,index)=>(

<div
key={index}
className="flex gap-3 items-start"
>

<CheckCircle2
size={18}
className="text-green-600 mt-1"
/>

<p className="text-gray-700">

{item}

</p>

</div>

))}

</div>

</div>

);

}