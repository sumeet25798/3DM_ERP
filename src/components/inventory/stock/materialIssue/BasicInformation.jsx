import { ClipboardList } from "lucide-react";

export default function BasicInformation() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <ClipboardList
          size={24}
          className="text-red-700"
        />

        <div>

          <h2 className="text-xl font-bold">
            Basic Information
          </h2>

          <p className="text-gray-500 text-sm">
            Enter material issue details.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div>

          <label className="block text-sm font-medium mb-2">
            Issue Number
          </label>

          <input
            type="text"
            value="AUTO GENERATED"
            readOnly
            className="w-full border rounded-lg px-4 py-2 bg-gray-100"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Issue Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Material Request No.
          </label>

          <input
            type="text"
            placeholder="MR Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Department
          </label>

          <select className="w-full border rounded-lg px-4 py-2">

            <option>Select Department</option>
            <option>Production</option>
            <option>Maintenance</option>
            <option>Quality</option>
            <option>R&D</option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Issued By
          </label>

          <input
            type="text"
            placeholder="Store Manager"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Issued To
          </label>

          <input
            type="text"
            placeholder="Employee Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-700 outline-none"
          />

        </div>

      </div>

    </div>
  );
}