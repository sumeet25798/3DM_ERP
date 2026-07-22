import React from "react";
import { Sparkles } from "lucide-react";

const EmailPrompt = ({
  prompt,
  setPrompt,
  onGenerate,
  loading,
}) => {
  return (
    <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Describe your email
        </h2>

        <p className="mt-2 text-slate-600">
          Tell 3D Magic Copilot what kind of email you want to generate.
        </p>
      </div>

      {/* Prompt */}

      <textarea
        rows={8}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={`Examples:

• Generate a follow-up email to a supplier regarding delayed raw material delivery.

• Write a quotation email for a new customer.

• Draft a leave approval email.

• Create a payment reminder for an overdue invoice.`}
        className="
          w-full
          resize-none
          rounded-2xl
          border
          border-red-200
          bg-red-50
          p-5
          text-slate-700
          outline-none
          transition
          placeholder:text-slate-400
          focus:border-red-500
          focus:bg-white
        "
      />

      {/* Character Count */}

      <div className="mt-3 flex justify-end">
        <span className="text-sm text-slate-500">
          {prompt.length} characters
        </span>
      </div>

      {/* Generate Button */}

      <div className="mt-6 flex justify-end">

        <button
          onClick={onGenerate}
          disabled={loading || !prompt.trim()}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-red-700
            px-6
            py-3
            font-medium
            text-white
            transition
            hover:bg-red-600
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <Sparkles size={18} />

          {loading ? "Generating..." : "Generate Email"}
        </button>

      </div>

    </div>
  );
};

export default EmailPrompt;