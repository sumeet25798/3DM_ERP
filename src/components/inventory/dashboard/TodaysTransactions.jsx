import {
  ArrowDownCircle,
  ArrowUpCircle,
  Repeat,
  Clock3,
  MapPin,
} from "lucide-react";

export default function TodaysTransactions({ transactions }) {

const typeIcon = (type) => {

  switch (type) {

    case "Stock In":
      return (
        <ArrowDownCircle
          size={22}
          className="text-green-600"
        />
      );

    case "Stock Out":
      return (
        <ArrowUpCircle
          size={22}
          className="text-red-600"
        />
      );

    default:
      return (
        <Repeat
          size={22}
          className="text-blue-600"
        />
      );

  }

};

  const statusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Today's Transactions
          </h2>

          <p className="text-gray-500 text-sm">
            Latest inventory movements
          </p>

        </div>

        <button className="text-red-700 font-semibold">
          View All
        </button>

      </div>

      <div className="space-y-5 max-h-[480px] overflow-y-auto pr-2">

        {transactions
  .slice(0, 4)
  .map((transaction) => (

          <div
            key={transaction.id}
            className="border rounded-2xl p-5 hover:shadow-lg transition"
          >

            {/* Top */}

            <div className="flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="bg-gray-100 p-3 rounded-xl">

                  {typeIcon(transaction.transaction)}

                </div>

                <div>

                  <h3 className="font-semibold text-lg">

                    {transaction.item}

                  </h3>

                  <p className="text-gray-500 text-sm">

                    {transaction.transactionId}

                  </p>

                </div>

              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                  transaction.status
                )}`}
              >
                {transaction.status}
              </span>

            </div>

            {/* Middle */}

            <div className="grid grid-cols-2 gap-4 mt-5">

              <div>

                <p className="text-gray-500 text-sm">

                  Transaction

                </p>

                <p className="font-semibold">

                  {transaction.transaction}

                </p>

              </div>

              <div>

                <p className="text-gray-500 text-sm">

                  Quantity

                </p>

                <p className="font-semibold">

                  {transaction.quantity}

                </p>

              </div>

            </div>

            {/* Bottom */}

            <div className="flex justify-between items-center mt-5 text-gray-500 text-sm">

              <div className="flex items-center gap-2">

                <MapPin size={16} />

                {transaction.warehouse}

              </div>

              <div className="flex items-center gap-2">

                <Clock3 size={16} />

                {transaction.time}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}