import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
ChevronLeft,
ChevronRight,
} from "lucide-react";

const pageOne=[

{
name:"Dashboard",
path:"/projects",
},

{
name:"Project Master",
path:"/projects/master",
},

{
name:"Active Projects",
path:"/projects/active",
},

{
name:"Tasks",
path:"/projects/tasks",
},

{
name:"Milestones",
path:"/projects/milestones",
},

{
name:"Resources",
path:"/projects/resources",
},
{
name:"Budget",
path:"/projects/budget",
},

{
name:"Documents",
path:"/projects/documents",
},
{
name:"Reports",
path:"/projects/reports",
},

{
name:"Analytics",
path:"/projects/analytics",
},
];

const pageTwo=[





{
name:"Settings",
path:"/projects/settings",
},

];

export default function ProjectsNavbar(){

const [page,setPage]=useState(1);

const links=page===1?pageOne:pageTwo;

return(

<div className="bg-white rounded-2xl shadow border p-3 mb-6">

<div className="flex items-center gap-3">

{page===2&&(

<button
onClick={()=>setPage(1)}
className="p-2 rounded-lg hover:bg-gray-100 transition"
>

<ChevronLeft size={20}/>

</button>

)}

<div className="flex gap-3 overflow-x-auto scrollbar-hide flex-1">

{links.map((link)=>(

<NavLink
key={link.name}
to={link.path}
className={({isActive})=>
`whitespace-nowrap px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
isActive
?"bg-red-700 text-white shadow"
:"bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700"
}`
}
>

{link.name}

</NavLink>

))}

</div>

{page===1&&(

<button
onClick={()=>setPage(2)}
className="p-2 rounded-lg hover:bg-gray-100 transition"
>

<ChevronRight size={20}/>

</button>

)}

</div>

</div>

);

}