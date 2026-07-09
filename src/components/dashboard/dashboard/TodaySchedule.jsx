import {
CalendarClock,
} from "lucide-react";

const schedule=[

{
time:"09:00 AM",
event:"Production Review Meeting",
},

{
time:"11:00 AM",
event:"Quality Audit",
},

{
time:"01:30 PM",
event:"Vendor Discussion",
},

{
time:"03:00 PM",
event:"Dispatch Planning",
},

{
time:"05:30 PM",
event:"Machine Maintenance",
},

];

export default function TodaySchedule(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="flex items-center gap-3 mb-6">

<CalendarClock
size={28}
className="text-red-700"
/>

<h2 className="text-2xl font-bold">

Today's Schedule

</h2>

</div>

<div className="space-y-5">

{schedule.map((item,index)=>(

<div
key={index}
className="flex justify-between border-b pb-4"
>

<div>

<p className="font-semibold">

{item.event}

</p>

</div>

<span className="text-red-700 font-medium">

{item.time}

</span>

</div>

))}

</div>

</div>

);

}