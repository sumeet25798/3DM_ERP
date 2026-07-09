import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
  open,
  title = "Confirm Action",
  message = "Are you sure you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmColor = "bg-red-700 hover:bg-red-800",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">

        {/* Icon */}

        <div className="flex justify-center">

          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">

            <AlertTriangle
              size={32}
              className="text-red-700"
            />

          </div>

        </div>

        {/* Content */}

        <div className="text-center mt-5">

          <h2 className="text-2xl font-bold">
            {title}
          </h2>

          <p className="text-gray-500 mt-3">
            {message}
          </p>

        </div>

        {/* Buttons */}

        <div className="flex justify-center gap-4 mt-8">

          <button
            onClick={onCancel}
            className="px-6 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className={`px-6 py-2 rounded-xl text-white transition ${confirmColor}`}
          >
            {confirmText}
          </button>

        </div>

      </div>

    </div>
  );
}