import { Truck } from "lucide-react";

export default function SupplierDetails() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <Truck
          size={24}
          className="text-red-700"
        />

        <div>

          <h2 className="text-xl font-bold">
            Supplier Details
          </h2>

          <p className="text-gray-500 text-sm">
            Enter supplier information.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Supplier Name
          </label>

          <input
            type="text"
            placeholder="Supplier Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Supplier Code
          </label>

          <input
            type="text"
            placeholder="Supplier Code"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Contact Person
          </label>

          <input
            type="text"
            placeholder="Contact Person"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Phone Number
          </label>

          <input
            type="tel"
            placeholder="Phone"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Delivery Challan No.
          </label>

          <input
            type="text"
            placeholder="Delivery Challan"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}