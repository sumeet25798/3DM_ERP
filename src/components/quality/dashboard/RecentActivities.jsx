import {
ClipboardCheck,
ShieldAlert,
CheckCircle2,
Clock3,
} from "lucide-react";

const activities=[

{
icon:ClipboardCheck,
title:"Inspection Completed",
desc:"IN-1025 Passed",
time:"8 mins ago",
},

{
icon:ShieldAlert,
title:"New NCR Created",
desc:"NCR-103",
time:"20 mins ago",
},

{
icon:CheckCircle2,
title:"CAPA Closed",
desc:"CAPA-041",
time:"1 hour ago",
},

{
icon:Clock3,
title:"Calibration Scheduled",
desc:"Torque Wrench",
time:"2 hours ago",
},

];

export default function RecentActivities(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<h2 className="text-2xl font-bold">

Recent Activities

</h2>

<p className="text-gray-500 text-sm mb-6">

Latest quality activities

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