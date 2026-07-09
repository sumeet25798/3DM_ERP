import { deadStockItems } from "../../../data/inventoryData";

export default function DeadStock() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Dead Stock
        </h2>

        <p className="text-gray-500 text-sm">
          Items with no recent inventory movement
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full text-sm">

          <thead>

            <tr className="border-b">

              <th className="text-left py-3">Item</th>

              <th className="text-left py-3">Warehouse</th>

              <th className="text-center py-3">Qty</th>

              <th className="text-center py-3">Last Movement</th>

              <th className="text-right py-3">Value</th>

            </tr>

          </thead>

          <tbody>

            {deadStockItems.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="py-3 font-medium">
                  {item.item}
                </td>

                <td>{item.warehouse}</td>

                <td className="text-center">
                  {item.quantity}
                </td>

                <td className="text-center text-red-600 font-medium">
                  {item.lastMovement}
                </td>

                <td className="text-right font-semibold">
                  {item.value}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}