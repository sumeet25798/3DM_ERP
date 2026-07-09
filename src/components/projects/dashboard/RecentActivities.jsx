import {
FolderKanban,
Users,
ClipboardCheck,
CheckCircle2,
} from "lucide-react";

const activities=[

{
icon:FolderKanban,
title:"New Project Created",
desc:"EV Loader Platform",
time:"15 mins ago",
},

{
icon:Users,
title:"Resource Assigned",
desc:"Software Team",
time:"30 mins ago",
},

{
icon:ClipboardCheck,
title:"Milestone Approved",
desc:"Phase 1 Completed",
time:"2 hours ago",
},

{
icon:CheckCircle2,
title:"Project Delivered",
desc:"Robot Plasma Upgrade",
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

Latest project activities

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