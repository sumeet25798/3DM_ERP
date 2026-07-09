import { X } from "lucide-react";
import { useState } from "react";

export default function AddLeadModal({ open, onClose, leads,
    setLeads, }) {
  const [lead, setLead] = useState({
    company: "",
    contact: "",
    mobile: "",
    email: "",
    source: "",
    category: "",
    product: "",
    budget: "",
    priority: "Medium",
    assigned: "",
    status: "New",
  });

  const handleChange = (e) => {
    setLead({
      ...lead,
      [e.target.name]: e.target.value,
    });
  };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log(lead);

//     // Add the new lead to the leads array
// const newLead = {
//     id: `LD${String(leads.length + 1).padStart(3, "0")}`,
//     company: lead.company,
//     contact: lead.contact,
//     source: lead.source,
//     priority: lead.priority,
//     assigned: lead.assigned || "Unassigned",
//     status: lead.status,
// };

// setLeads((prevLeads) => [newLead, ...prevLeads]);

// alert("Lead Added Successfully!");

// onClose();
//   };

const handleSubmit = (e) => {
  e.preventDefault();

  const newLead = {
    id: `LD${String(leads.length + 1).padStart(3, "0")}`,
    company: lead.company,
    contact: lead.contact,
    source: lead.source,
    priority: lead.priority,
    assigned: lead.assigned || "Unassigned",
    status: lead.status,
  };

  console.log("New Lead:", newLead);

  setLeads((prev) => {
    const updated = [newLead, ...prev];
    console.log("Updated Leads:", updated);
    return updated;
  });

  onClose();
};

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl w-full max-w-5xl p-8 shadow-xl relative">

        <button
          onClick={onClose}
          className="absolute right-6 top-6"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-bold mb-8">
          Add New Lead
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >

          <Input
            label="Company Name"
            name="company"
            value={lead.company}
            onChange={handleChange}
          />

          <Input
            label="Contact Person"
            name="contact"
            value={lead.contact}
            onChange={handleChange}
          />

          <Input
            label="Mobile"
            name="mobile"
            value={lead.mobile}
            onChange={handleChange}
          />

          <Input
            label="Email"
            name="email"
            value={lead.email}
            onChange={handleChange}
          />

          <Select
            label="Lead Source"
            name="source"
            value={lead.source}
            onChange={handleChange}
            options={[
              "Website",
              "LinkedIn",
              "IndiaMART",
              "Referral",
              "TradeIndia",
              "Cold Calling",
            ]}
          />

          <Select
            label="Business Category"
            name="category"
            value={lead.category}
            onChange={handleChange}
            options={[
              "Engineering",
              "Manufacturing",
              "Software",
              "Vehicle",
            ]}
          />

          <Input
            label="Product Interested"
            name="product"
            value={lead.product}
            onChange={handleChange}
          />

          <Input
            label="Estimated Budget"
            name="budget"
            value={lead.budget}
            onChange={handleChange}
          />

          <Select
            label="Priority"
            name="priority"
            value={lead.priority}
            onChange={handleChange}
            options={[
              "Low",
              "Medium",
              "High",
            ]}
          />

          <Select
            label="Status"
            name="status"
            value={lead.status}
            onChange={handleChange}
            options={[
              "New",
              "Contacted",
              "Qualified",
              "Quotation Sent",
            ]}
          />

          <Input
            label="Assigned To"
            name="assigned"
            value={lead.assigned}
            onChange={handleChange}
          />

          <div></div>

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
              Save Lead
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
        <option value="">Select</option>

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