import { Upload } from "lucide-react";

export default function UploadField({
  title,
  subtitle,
  accept = "*",
  onChange,
}) {
  return (
    <label className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-red-700 hover:bg-red-50 transition">

      <Upload
        size={42}
        className="text-red-700 mb-4"
      />

      <h3 className="font-semibold text-lg">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-2">
        {subtitle}
      </p>

      <span className="mt-5 px-5 py-2 rounded-lg bg-red-700 text-white text-sm font-medium hover:bg-red-800 transition">
        Browse Files
      </span>

      <input
        type="file"
        accept={accept}
        onChange={onChange}
        className="hidden"
      />

    </label>
  );
}