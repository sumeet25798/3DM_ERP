import { Clock3 } from "lucide-react";
import { pendingPayments } from "../../../data/accountsData";

export default function PendingPaymentsTable() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <h2 className="text-2xl font-bold">

        Pending Vendor Payments

      </h2>

      <p className="text-gray-500 text-sm mb-6">

        Upcoming payment schedule

      </p>

      <div className="space-y-4">

        {pendingPayments.map((payment)=>(

          <div
            key={payment.vendor}
            className="border rounded-xl p-4 hover:shadow transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-semibold">

                  {payment.vendor}

                </h3>

                <p className="text-gray-500 text-sm">

                  Amount : {payment.amount}

                </p>

              </div>

              <Clock3
                className="text-yellow-600"
              />

            </div>

            <div className="mt-4 flex justify-between text-sm">

              <span>

                Due Date

              </span>

              <span className="font-medium text-red-700">

                {payment.due}

              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}