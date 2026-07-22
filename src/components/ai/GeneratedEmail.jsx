import React from "react";
import { Mail } from "lucide-react";

const GeneratedEmail = ({ email, tone }) => {
  return (
    <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">

      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-red-100 p-3">
          <Mail className="text-red-700" size={22} />
        </div>

<div className="flex w-full items-center justify-between">

  <div>
    <h2 className="text-2xl font-bold text-slate-800">
      Generated Email
    </h2>

    <p className="text-slate-600">
      AI generated this email using the selected tone.
    </p>
  </div>

  <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-medium text-red-700">
    {tone}
  </span>

</div>
      </div>

      <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
        <pre
          className="
            whitespace-pre-wrap
            font-sans
            leading-7
            text-slate-700
          "
        >
          {email}
        </pre>
      </div>

    </div>
  );
};

export default GeneratedEmail;