import { Truck } from "lucide-react";

export default function VendorDetails({
  formData,
  handleChange,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Truck className="text-red-700" size={24} />

        <div>
          <h2 className="text-xl font-bold">
            Vendor Details
          </h2>

          <p className="text-gray-500 text-sm">
            Configure supplier information for this inventory item.
          </p>
        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Preferred Vendor */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Preferred Vendor
          </label>

         <select
  name="preferredVendor"
  value={formData.preferredVendor}
  onChange={handleChange}
  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
>

            <option>Select Vendor</option>

            <option>ABC Industries</option>

            <option>SKF India</option>

            <option>Tata Steel</option>

            <option>Bosch</option>

            <option>3D Magic Supplies</option>

          </select>

        </div>

        {/* Vendor Code */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Vendor Code
          </label>

<input
  type="text"
  name="vendorCode"
  value={formData.vendorCode}
  onChange={handleChange}
  placeholder="Vendor Code"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Contact Person */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Contact Person
          </label>

<input
  type="text"
  name="contactPerson"
  value={formData.contactPerson}
  onChange={handleChange}
  placeholder="Contact Person"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        {/* Email */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="vendor@email.com"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}