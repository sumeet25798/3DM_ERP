import { X } from "lucide-react";
import { useState } from "react";

export default function StockTransactionModal({
  open,
  onClose,
  transactions,
  setTransactions,
}) {

  const [transaction, setTransaction] = useState({
    type: "",
    item: "",
    quantity: "",
    source: "",
    destination: "",
    remarks: "",
    attachment: null,
  });

  if (!open) return null;

  const handleChange = (e) => {
    setTransaction({
      ...transaction,
      [e.target.name]: e.target.value,
    });
  };

  const handleFile = (e) => {
    setTransaction({
      ...transaction,
      attachment: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: `TR${String(transactions.length + 1).padStart(3, "0")}`,
      item: transaction.item,
      type: transaction.type,
      qty: transaction.quantity,
      warehouse:
        transaction.type === "Transfer"
          ? `${transaction.source} → ${transaction.destination}`
          : transaction.source,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "Pending",
    };

    setTransactions([newTransaction, ...transactions]);

    alert("Transaction Submitted Successfully!");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl w-full max-w-4xl p-8 relative">

        <button
          onClick={onClose}
          className="absolute top-6 right-6"
        >
          <X size={24}/>
        </button>

        <h2 className="text-3xl font-bold mb-8">
          New Stock Transaction
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >

          <Select
            label="Transaction Type"
            name="type"
            value={transaction.type}
            onChange={handleChange}
            options={[
              "Purchase",
              "Sale",
              "Transfer",
              "Adjustment",
            ]}
          />

          <Input
            label="Item"
            name="item"
            value={transaction.item}
            onChange={handleChange}
          />

          <Input
            label="Quantity"
            name="quantity"
            type="number"
            value={transaction.quantity}
            onChange={handleChange}
          />

          <Input
            label="Source Warehouse"
            name="source"
            value={transaction.source}
            onChange={handleChange}
          />

          <Input
            label="Destination Warehouse"
            name="destination"
            value={transaction.destination}
            onChange={handleChange}
          />

          <Input
            label="Remarks"
            name="remarks"
            value={transaction.remarks}
            onChange={handleChange}
          />

          <div className="col-span-2">

            <label className="font-medium block mb-2">
              Attachment
            </label>

            <input
              type="file"
              onChange={handleFile}
            />

          </div>

          <div className="col-span-2 flex justify-end gap-4 mt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 bg-red-700 text-white rounded-xl hover:bg-red-800"
            >
              Submit for Approval
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

function Input({ label, ...props }) {

  return (

    <div>

      <label className="font-medium block mb-2">
        {label}
      </label>

      <input
        {...props}
        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-500"
      />

    </div>

  );

}

function Select({ label, options, ...props }) {

  return (

    <div>

      <label className="font-medium block mb-2">
        {label}
      </label>

      <select
        {...props}
        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-500"
      >

        <option value="">
          Select
        </option>

        {options.map((option) => (

          <option
            key={option}
            value={option}
          >
            {option}
          </option>

        ))}

      </select>

    </div>

  );

}