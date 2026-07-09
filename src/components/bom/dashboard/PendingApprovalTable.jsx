import { CheckCircle2, Clock3 } from "lucide-react";

import { pendingApproval } from "../../../data/bomData";

export default function PendingApprovalTable() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Pending Approval
          </h2>

          <p className="text-gray-500 text-sm">
            BOMs awaiting approval
          </p>

        </div>

        <button className="text-red-700 font-semibold">
          View All
        </button>

      </div>

      <div className="space-y-5">

        {pendingApproval.map((bom) => (

          <div
            key={bom.code}
            className="border rounded-2xl p-5 hover:shadow-md transition"
          >

            <div className="flex justify-between items-start">

              <div>

                <h3 className="font-semibold text-lg">

                  {bom.product}

                </h3>

                <p className="text-gray-500 text-sm">

                  {bom.code}

                </p>

              </div>

              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">

                Pending

              </span>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">

              <div>

                <p className="text-gray-500 text-sm">

                  Requested By

                </p>

                <p className="font-semibold">

                  {bom.requestedBy}

                </p>

              </div>

              <div>

                <p className="text-gray-500 text-sm">

                  Effective Date

                </p>

                <p className="font-semibold">

                  {bom.date}

                </p>

              </div>

            </div>

            <div className="flex justify-between items-center mt-5">

              <div className="flex items-center gap-2 text-gray-500 text-sm">

                <Clock3 size={16} />

                Waiting for Engineering Approval

              </div>

              <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition">

                <CheckCircle2 size={18} />

                Approve

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}