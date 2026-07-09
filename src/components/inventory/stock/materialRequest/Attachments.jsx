import { Paperclip } from "lucide-react";
import UploadField from "../../common/UploadField";

export default function Attachments() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <Paperclip
          className="text-red-700"
          size={24}
        />

        <div>

          <h2 className="text-xl font-bold">
            Attachments
          </h2>

          <p className="text-gray-500 text-sm">
            Upload supporting request documents.
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <UploadField
          title="Material Request Form"
          subtitle="PDF"
          accept=".pdf"
        />

        <UploadField
          title="Drawing / Specification"
          subtitle="PDF"
          accept=".pdf"
        />

        <UploadField
          title="Supporting Documents"
          subtitle="ZIP, PDF"
          accept=".zip,.pdf"
        />

      </div>

    </div>
  );
}