import { useState } from "react";
import {
  Mail,
  Sparkles,
  Send,
  Wand2,
  Languages,
  FileText,
  RotateCcw,
} from "lucide-react";

import EmailPrompt from "./EmailPrompt";
import AILoader from "./AILoader";
import GeneratedEmail from "./GeneratedEmail";
import EmailActions from "./EmailActions";



const templates = [
  "Follow-up Email",
  "Purchase Request",
  "Quotation",
  "Meeting Invitation",
  "Leave Approval",
  "Production Update",
];

export default function EmailGenerator() {
const [prompt, setPrompt] = useState("");
const [loading, setLoading] = useState(false);
const [generatedEmail, setGeneratedEmail] = useState("");
const [tone, setTone] = useState("Professional");

const emailTones = {
  Professional: `...`,
  Friendly: `...`,
  Formal: `...`,
  Concise: `...`,
};

const handleGenerate = () => {
  if (!prompt.trim()) return;

  setLoading(true);

  setTimeout(() => {
    setGeneratedEmail(`Subject: Follow-up on Delayed Material Delivery

Dear ABC Steel Team,

I hope you are doing well.

We would like to follow up regarding the pending delivery of raw materials.

The delay is affecting our production schedule.

Kindly share the updated delivery timeline and any potential solutions to expedite the process.

Regards,

Procurement Team
3D Magic Info Solutions`);

    setLoading(false);
  }, 2000);
};

const handleToneChange = () => {
  const tones = [
    "Professional",
    "Friendly",
    "Formal",
    "Concise",
  ];

  const current = tones.indexOf(tone);
  const next = (current + 1) % tones.length;

  const newTone = tones[next];

  setTone(newTone);
  setGeneratedEmail(emailTones[newTone]);
};

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">

        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-red-100 p-4">
            <Mail className="text-red-700" size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              AI Email Assistant
            </h1>

            <p className="mt-2 text-slate-600">
              Generate professional ERP emails using AI.
            </p>
          </div>

        </div>

      </div>

      {/* Templates */}

      <div>

        <h2 className="mb-4 text-lg font-semibold text-slate-700">
          Quick Templates
        </h2>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">

          {templates.map((item) => (

            // <button
            //   key={item}
            //   className="rounded-2xl border border-red-200 bg-white p-5 text-left transition hover:border-red-500 hover:bg-red-50"
            // >

<button
  key={item}
  onClick={() => {
    switch (item) {
      case "Follow-up Email":
        setPrompt(
          "Generate a follow-up email to ABC Steel regarding delayed delivery of raw materials."
        );
        break;

      case "Purchase Request":
        setPrompt(
          "Generate a purchase request email for new manufacturing equipment."
        );
        break;

      case "Quotation":
        setPrompt(
          "Generate a quotation email for a new customer."
        );
        break;

      case "Meeting Invitation":
        setPrompt(
          "Generate a meeting invitation for tomorrow's production review meeting."
        );
        break;

      case "Leave Approval":
        setPrompt(
          "Generate a leave approval email for an employee."
        );
        break;

      case "Production Update":
        setPrompt(
          "Generate a production status update email for management."
        );
        break;

      default:
        break;
    }
  }}
  className="rounded-2xl border border-red-200 bg-white p-5 text-left transition hover:border-red-500 hover:bg-red-50"
>

              <div className="flex items-center gap-3">

                <Sparkles
                  size={18}
                  className="text-red-700"
                />

                <span className="font-medium">
                  {item}
                </span>

              </div>

            </button>

          ))}

        </div>

      </div>

      {/* Prompt */}

      <EmailPrompt
  prompt={prompt}
  setPrompt={setPrompt}
  loading={loading}
  onGenerate={handleGenerate}
/>

      {/* AI Tools */}

      <div>

        <h2 className="mb-4 text-lg font-semibold text-slate-700">
          AI Tools
        </h2>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">

            <Wand2 className="mb-3 text-red-700" />

            Improve Writing

          </button>

          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">

            <Languages className="mb-3 text-red-700" />

            Translate

          </button>

          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">

            <FileText className="mb-3 text-red-700" />

            Summarize

          </button>

          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">

            <Send className="mb-3 text-red-700" />

            Reply Draft

          </button>

        </div>

      </div>

      {/* Output */}

      {loading ? (
  <AILoader />
) : generatedEmail ? (
  <>
    <GeneratedEmail
    email={generatedEmail}
    tone={tone}
/>
    <EmailActions
    onToneChange={handleToneChange}
/>
  </>
) : (
  <div className="rounded-3xl border border-dashed border-red-200 bg-red-50 p-12 text-center text-slate-500">
    AI generated email will appear here...
  </div>
)}

    </div>
  );
}