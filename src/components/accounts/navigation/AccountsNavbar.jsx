import {useState} from "react";
import {NavLink} from "react-router-dom";
import {ChevronLeft,ChevronRight} from "lucide-react";

const pageOne=[

{name:"Dashboard",path:"/accounts"},

{name:"Chart of Accounts",path:"/accounts/chart"},

{name:"Journal Entries",path:"/accounts/journal"},

{name:"Payment Voucher",path:"/accounts/payment"},

{name:"Receipt Voucher",path:"/accounts/receipt"},

{name:"Sales Invoice",path:"/accounts/sales"},

{name:"Purchase Invoice",path:"/accounts/purchase"},

{name:"Cost Centers",path:"/accounts/cost"},

];

const pageTwo=[

{name:"GST Dashboard",path:"/accounts/gst"},

{name:"Bank Reconciliation",path:"/accounts/bank"},

{name:"Reports",path:"/accounts/reports"},

{name:"Analytics",path:"/accounts/analytics"},

{name:"Settings",path:"/accounts/settings"},

];

export default function AccountsNavbar(){

const [page,setPage]=useState(1);

const links=page===1?pageOne:pageTwo;

return(

<div className="bg-white rounded-2xl shadow border p-3 mb-6">

<div className="flex items-center gap-3">

{page===2&&(

<button
onClick={()=>setPage(1)}
className="p-2 rounded-lg hover:bg-gray-100"
>

<ChevronLeft size={20}/>

</button>

)}

<div className="flex gap-3 overflow-x-auto scrollbar-hide flex-1">

{links.map(link=>(

<NavLink
key={link.name}
to={link.path}
className={({isActive})=>
`whitespace-nowrap px-5 py-2 rounded-xl font-medium transition-all ${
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
className="p-2 rounded-lg hover:bg-gray-100"
>

<ChevronRight size={20}/>

</button>

)}

</div>

</div>

);

}