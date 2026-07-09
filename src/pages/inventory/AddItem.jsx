import ItemInformation from "../../components/inventory/itemMaster/ItemInformation";
import Classification from "../../components/inventory/itemMaster/Classification";
import Specifications from "../../components/inventory/itemMaster/Specifications";
import InventorySettings from "../../components/inventory/itemMaster/InventorySettings";
import Pricing from "../../components/inventory/itemMaster/Pricing";
import VendorDetails from "../../components/inventory/itemMaster/VendorDetails";
import Attachments from "../../components/inventory/itemMaster/Attachments";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddItem() {
    const navigate = useNavigate();
    const handleSave = () => {
    console.log(formData);
};
    const [formData, setFormData] = useState({

  itemCode: `ITM${Date.now().toString().slice(-5)}`,

  itemName: "",

  shortName: "",

  description: "",

  category: "",

  subCategory: "",

  brand: "",

  manufacturer: "",

  unit: "",

  itemType: "",

  drawingNumber: "",

  revision: "",

  weight: "",

  dimensions: "",

  color: "",

  material: "",

  minStock: "",

  maxStock: "",

  reorderLevel: "",

  leadTime: "",

  shelfLife: "",

  openingStock: "",

  openingValue: "",

  purchasePrice: "",

  sellingPrice: "",

  standardCost: "",

  gst: "",

  hsnCode: "",

  preferredVendor: "",

  vendorCode: "",

  contactPerson: "",

  email: "",

  image: null,

  cadDrawing: null,

  datasheet: null,

  status: "Active",

});

const handleChange = (e) => {

  const { name, value, files } = e.target;

  setFormData((prev) => ({

    ...prev,

    [name]: files ? files[0] : value,

  }));

};

  return (
    <div className="space-y-6">

      <div className="bg-white rounded-2xl shadow border p-6">

        <h1 className="text-3xl font-bold">
          Add New Item
        </h1>

        <p className="text-gray-500 mt-2">
          Create a new inventory item.
        </p>

      </div>

      <ItemInformation

    formData={formData}

    handleChange={handleChange}

/>

<Classification
    formData={formData}
    handleChange={handleChange}
/>

<Specifications
    formData={formData}
    handleChange={handleChange}
/>

<InventorySettings
    formData={formData}
    handleChange={handleChange}
/>

<Pricing
    formData={formData}
    handleChange={handleChange}
/>

<VendorDetails
    formData={formData}
    handleChange={handleChange}
/>

<Attachments
    formData={formData}
    handleChange={handleChange}
/>

      <div className="flex justify-end gap-4 pb-10">

<button
  onClick={() => navigate("/inventory")}
  className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition"
>
  Cancel
</button>

        <button
  onClick={() => {
    alert("Item Saved Successfully");
    navigate("/inventory");
  }}
  className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-lg"
>
  Save Item
</button>

      </div>

    </div>
  );
}