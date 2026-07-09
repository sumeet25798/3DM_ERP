import {
Factory,
Package,
ShieldCheck,
Truck,
Wallet,
} from "lucide-react";

const activities=[

{
icon:Factory,
title:"Production Started",
time:"10 mins ago",
},

{
icon:ShieldCheck,
title:"Quality Inspection Passed",
time:"22 mins ago",
},

{
icon:Package,
title:"Inventory Updated",
time:"45 mins ago",
},

{
icon:Truck,
title:"Dispatch Completed",
time:"1 hour ago",
},

{
icon:Wallet,
title:"Invoice Generated",
time:"Today",
},

];

export default function RecentActivities(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<h2 className="text-2xl font-bold">

Recent Activities

</h2>

<p className="text-gray-500 mb-6">

Latest ERP activities

</p>

<div className="space-y-5">

{activities.map((item,index)=>{

const Icon=item.icon;

return(

<div
key={index}
className="flex gap-4"
>

<div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">

<Icon
size={20}
className="text-red-700"
/>

</div>

<div className="flex-1">

<h3 className="font-semibold">

{item.title}

</h3>

<p className="text-sm text-gray-500">

{item.time}

</p>

</div>

</div>

);

})}

</div>

</div>

);

}