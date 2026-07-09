import {
Brain,
TrendingUp,
AlertTriangle,
Package,
Factory,
CheckCircle2,
} from "lucide-react";

const insights=[

{
icon:TrendingUp,
text:"Revenue expected to increase by 8% this month.",
},

{
icon:Package,
text:"Battery stock will reach reorder level in 3 days.",
},

{
icon:Factory,
text:"Machine CNC-07 maintenance due tomorrow.",
},

{
icon:AlertTriangle,
text:"Supplier ABC delivery delayed by 1 day.",
},

{
icon:CheckCircle2,
text:"Production efficiency improved by 6%.",
},

];

export default function AIInsights(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="flex items-center gap-3 mb-6">

<Brain
size={30}
className="text-red-700"
/>

<div>

<h2 className="text-2xl font-bold">

AI Business Insights

</h2>

<p className="text-gray-500">

Smart recommendations

</p>

</div>

</div>

<div className="space-y-5">

{insights.map((item,index)=>{

const Icon=item.icon;

return(

<div
key={index}
className="flex gap-4"
>

<div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center">

<Icon
size={18}
className="text-red-700"
/>

</div>

<p className="text-gray-700 flex-1">

{item.text}

</p>

</div>

);

})}

</div>

</div>

);

}