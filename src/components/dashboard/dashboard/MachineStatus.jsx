import {
Factory,
Settings,
Wrench,
AlertTriangle,
} from "lucide-react";

const machines=[

{
title:"Running",
value:18,
icon:Factory,
color:"bg-green-100 text-green-600",
},

{
title:"Idle",
value:4,
icon:Settings,
color:"bg-blue-100 text-blue-600",
},

{
title:"Maintenance",
value:2,
icon:Wrench,
color:"bg-yellow-100 text-yellow-600",
},

{
title:"Breakdown",
value:1,
icon:AlertTriangle,
color:"bg-red-100 text-red-600",
},

];

export default function MachineStatus(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<h2 className="text-2xl font-bold mb-6">

Machine Status

</h2>

<div className="grid grid-cols-2 gap-5">

{machines.map((item)=>{

const Icon=item.icon;

return(

<div
key={item.title}
className="border rounded-xl p-5 text-center hover:shadow transition"
>

<div className={`w-14 h-14 rounded-full mx-auto flex items-center justify-center ${item.color}`}>

<Icon size={28}/>

</div>

<h3 className="font-semibold mt-4">

{item.title}

</h3>

<p className="text-3xl font-bold mt-2">

{item.value}

</p>

</div>

);

})}

</div>

</div>

);

}