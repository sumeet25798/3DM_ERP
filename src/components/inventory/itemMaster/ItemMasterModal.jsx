import { X } from "lucide-react";
import { useState } from "react";

export default function ItemMasterModal({
  open,
  onClose,
  items,
  setItems,
}) {

  const [item, setItem] = useState({
    itemName: "",
    category: "",
    subCategory: "",
    unit: "",
    brand: "",
    hsn: "",
    gst: "",
    purchasePrice: "",
    sellingPrice: "",
    reorderLevel: "",
    image: null,
    drawing: null,
  });

  if (!open) return null;

  const handleChange = (e) => {
    setItem({
      ...item,
      [e.target.name]: e.target.value,
    });
  };

  const handleFile = (e) => {
    setItem({
      ...item,
      [e.target.name]: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newItem = {
      id: `ITM${String(items.length + 1).padStart(3, "0")}`,
      item: item.itemName,
      warehouse: "Main Warehouse",
      qty: 0,
      reorder: item.reorderLevel,
      status: "Normal",
      ...item,
    };

    setItems([newItem, ...items]);

    alert("Item Added Successfully!");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl w-full max-w-6xl p-8 relative max-h-[90vh] overflow-y-auto">

        <button
          onClick={onClose}
          className="absolute right-6 top-6"
        >
          <X />
        </button>

        <h2 className="text-3xl font-bold mb-8">
          Item Master
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >
            <div className="col-span-2">

  <label className="font-medium block mb-2">
    Item Code
  </label>

  <input
    readOnly
    value={`ITM${String(items.length + 1).padStart(3, "0")}`}
    className="w-full border rounded-xl p-3 bg-gray-100"
  />

</div>

<Input
  label="Item Name"
  name="itemName"
  value={item.itemName}
  onChange={handleChange}
/>

<Select
  label="Category"
  name="category"
  value={item.category}
  onChange={handleChange}
  options={[
    "Raw Material",
    "Finished Goods",
    "Consumables",
    "Spare Parts",
  ]}
/>

<Input
  label="Sub Category"
  name="subCategory"
  value={item.subCategory}
  onChange={handleChange}
/>

<Select
  label="Unit"
  name="unit"
  value={item.unit}
  onChange={handleChange}
  options={[
    "Kg",
    "Nos",
    "Litre",
    "Meter",
  ]}
/>

<Input
  label="Brand"
  name="brand"
  value={item.brand}
  onChange={handleChange}
/>

<Input
  label="HSN Code"
  name="hsn"
  value={item.hsn}
  onChange={handleChange}
/>

<Select
  label="GST %"
  name="gst"
  value={item.gst}
  onChange={handleChange}
  options={[
    "5",
    "12",
    "18",
    "28",
  ]}
/>

<Input
  label="Purchase Price"
  name="purchasePrice"
  value={item.purchasePrice}
  onChange={handleChange}
/>

<Input
  label="Selling Price"
  name="sellingPrice"
  value={item.sellingPrice}
  onChange={handleChange}
/>

<Input
  label="Reorder Level"
  name="reorderLevel"
  value={item.reorderLevel}
  onChange={handleChange}
/>

<div>

  <label className="font-medium block mb-2">
    Upload Image
  </label>

  <input
    type="file"
    name="image"
    onChange={handleFile}
    className="w-full"
  />

</div>

<div>

  <label className="font-medium block mb-2">
    Upload Drawing
  </label>

  <input
    type="file"
    name="drawing"
    onChange={handleFile}
    className="w-full"
  />

</div>

<div className="col-span-2 flex justify-end gap-4 mt-6">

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
    Save
  </button>

  <button
    type="button"
    className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800"
  >
    Save & New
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