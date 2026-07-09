import { Package } from "lucide-react";

const inventory = [

  {
    title: "Raw Material",
    value: "82%",
  },

  {
    title: "Finished Goods",
    value: "68%",
  },

  {
    title: "Reserved Stock",
    value: "35%",
  },

  {
    title: "Low Stock Items",
    value: "12",
  },

];

export default function InventoryOverview(){

return(

<div className="bg-white rounded-2xl shadow border p-6">

<h2 className="text-2xl font-bold mb-6">

Inventory Overview

</h2>

<div className="space-y-5">

{inventory.map((item)=>(

<div key={item.title}>

<div className="flex justify-between mb-2">

<div className="flex items-center gap-2">

<Package size={18}/>

<span className="font-medium">

{item.title}

</span>

</div>

<span className="font-bold">

{item.value}

</span>

</div>

<div className="w-full h-3 rounded-full bg-gray-200">

<div
className="h-3 rounded-full bg-red-700"
style={{width:item.value}}
></div>

</div>

</div>

))}

</div>

</div>

);

}