import {
  Check,
  X,
} from "lucide-react";

const approvals = [

  {
    title: "BOM Approval",
    id: "BOM-1045",
  },

  {
    title: "Production Plan",
    id: "PP-2034",
  },

  {
    title: "Vendor Payment",
    id: "PAY-845",
  },

  {
    title: "Purchase Order",
    id: "PO-1028",
  },

];

export default function PendingApprovals() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">

        Pending Approvals

      </h2>

      <p className="text-gray-500 mb-6">

        Awaiting management approval

      </p>

      <div className="space-y-4">

        {approvals.map((item)=>(

          <div
            key={item.id}
            className="border rounded-xl p-4 flex justify-between items-center hover:shadow transition"
          >

            <div>

              <h3 className="font-semibold">

                {item.title}

              </h3>

              <p className="text-gray-500 text-sm">

                {item.id}

              </p>

            </div>

            <div className="flex gap-2">

              <button className="bg-green-100 text-green-700 p-2 rounded-lg">

                <Check size={18}/>

              </button>

              <button className="bg-red-100 text-red-700 p-2 rounded-lg">

                <X size={18}/>

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}