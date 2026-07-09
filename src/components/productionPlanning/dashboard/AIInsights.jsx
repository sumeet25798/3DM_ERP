import {
Brain,
CheckCircle2,
} from "lucide-react";

const insights=[

"AI recommends shifting Order PP-1045 to Plant-2.",

"Machine overload predicted on CNC-04.",

"Battery Pack shortage expected within 48 hours.",

"Production efficiency can improve by 8% through load balancing.",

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

AI Insights

</h2>

<p className="text-gray-500 text-sm">

Smart planning recommendations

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