import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { recentProjects } from "../../../data/projectsData";

export default function RecentProjectsTable(){

const badge=(status)=>{

switch(status){

case "Running":
return "bg-blue-100 text-blue-700";

case "Planning":
return "bg-yellow-100 text-yellow-700";

case "Completed":
return "bg-green-100 text-green-700";

default:
return "bg-gray-100 text-gray-700";

}

}

return(

<div className="bg-white rounded-2xl shadow border p-6">

<div className="flex justify-between items-center mb-6">

<div>

<h2 className="text-2xl font-bold">

Recent Projects

</h2>

<p className="text-gray-500 text-sm">

Latest project updates

</p>

</div>

<button className="text-red-700 font-semibold">

View All

</button>

</div>

<div className="overflow-x-auto">

<table className="w-full">

<thead>

<tr className="bg-gray-100">

<th className="p-3 text-left">

Project

</th>

<th className="p-3 text-left">

Manager

</th>

<th className="p-3 text-center">

Status

</th>

<th className="p-3 text-center">

Actions

</th>

</tr>

</thead>

<tbody>

{recentProjects.map((project)=>(

<tr
key={project.project}
className="border-b hover:bg-gray-50 transition"
>

<td className="p-3 font-semibold">

{project.project}

</td>

<td className="p-3">

{project.manager}

</td>

<td className="p-3 text-center">

<span className={`px-3 py-1 rounded-full text-sm font-medium ${badge(project.status)}`}>

{project.status}

</span>

</td>

<td className="p-3">

<div className="flex justify-center gap-3">

<Eye
size={18}
className="text-blue-600 cursor-pointer"
/>

<Pencil
size={18}
className="text-green-600 cursor-pointer"
/>

<Trash2
size={18}
className="text-red-600 cursor-pointer"
/>

</div>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}