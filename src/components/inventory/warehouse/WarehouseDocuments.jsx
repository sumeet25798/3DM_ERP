import {
  Upload,
  Image,
  FileArchive,
  FileText,
  ShieldCheck,
} from "lucide-react";

export default function WarehouseDocuments() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <Upload
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Warehouse Documents
          </h2>

          <p className="text-gray-500 text-sm">
            Upload warehouse related documents and drawings.
          </p>

        </div>

      </div>

      {/* Upload Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Warehouse Image */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <Image
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            Warehouse Image
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            JPG / PNG
          </p>

          <input
            type="file"
            accept="image/*"
            className="mt-4 w-full text-sm"
          />

        </div>

        {/* Layout Drawing */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <FileArchive
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            Layout Drawing
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            DWG / DXF / PDF
          </p>

          <input
            type="file"
            className="mt-4 w-full text-sm"
          />

        </div>

        {/* Safety Certificate */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <ShieldCheck
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            Safety Certificate
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            PDF / DOCX
          </p>

          <input
            type="file"
            className="mt-4 w-full text-sm"
          />

        </div>

        {/* Additional Documents */}

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-700 transition">

          <FileText
            size={42}
            className="mx-auto text-red-700 mb-3"
          />

          <h3 className="font-semibold">
            Additional Documents
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            PDF / XLSX / DOCX
          </p>

          <input
            type="file"
            className="mt-4 w-full text-sm"
          />

        </div>

      </div>

    </div>
  );
}