import { Upload, Image, FileText, FileArchive } from "lucide-react";

export default function Attachments({
  formData,
  handleChange,
}) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Upload className="text-red-700" size={24} />

        <div>

          <h2 className="text-xl font-bold">
            Attachments
          </h2>

          <p className="text-gray-500 text-sm">
            Upload supporting files related to the inventory item.
          </p>

        </div>

      </div>

      {/* Upload Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Image Upload */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <Image
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            Item Image
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            JPG, PNG
          </p>

<input
    type="file"
    name="image"
    accept="image/*"
    onChange={handleChange}
    className="mt-4 w-full text-sm"
/>

        </div>

        {/* CAD Upload */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <FileArchive
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            CAD Drawing
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            DWG, DXF, STEP
          </p>

<input
    type="file"
    name="cadDrawing"
    onChange={handleChange}
    className="mt-4 w-full text-sm"
/>

        </div>

        {/* Datasheet */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <FileText
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            Datasheet
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            PDF, DOCX
          </p>

<input
    type="file"
    name="datasheet"
    onChange={handleChange}
    className="mt-4 w-full text-sm"
/>

        </div>

      </div>

    </div>
  );
}