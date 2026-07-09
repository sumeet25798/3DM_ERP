import {
Receipt,
Wallet,
BadgeIndianRupee,
Clock3,
} from "lucide-react";

const activities=[

{
icon:Receipt,
title:"Invoice Generated",
desc:"INV-1026",
time:"12 mins ago",
},

{
icon:Wallet,
title:"Vendor Payment Approved",
desc:"Steel Corp",
time:"35 mins ago",
},

{
icon:BadgeIndianRupee,
title:"GST Return Submitted",
desc:"GSTR-3B",
time:"2 hours ago",
},

{
icon:Clock3,
title:"Bank Reconciliation Completed",
desc:"HDFC Bank",
time:"Today",
},

];

export default function RecentActivities(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<h2 className="text-2xl font-bold">

Recent Activities

</h2>

<p className="text-gray-500 text-sm mb-6">

Latest accounting activities

</p>

<div className="space-y-5">

{activities.map((item,index)=>{

const Icon=item.icon;

return(

<div
key={index}
className="flex gap-4"
>

<div className="bg-red-100 p-3 rounded-xl">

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

{item.desc}

</p>

</div>

<span className="text-xs text-gray-400">

{item.time}

</span>

</div>

);

})}

</div>

</div>

);

}