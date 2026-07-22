import React from "react";
import {
  Copy,
  Wand2,
  Smile,
  Languages,
  Send,
  Save,
} from "lucide-react";

const actions = [
  {
    icon: Copy,
    title: "Copy",
  },
  {
    icon: Wand2,
    title: "Rewrite",
  },
  {
    icon: Smile,
    title: "Change Tone",
  },
  {
    icon: Languages,
    title: "Translate",
  },
  {
    icon: Send,
    title: "Send",
  },
  {
    icon: Save,
    title: "Save Template",
  },
];

const EmailActions = ({
    onToneChange
}) => {
  return (
    <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        AI Actions
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
                onClick={
        action.title === "Change Tone"
            ? onToneChange
            : undefined
    }
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-red-200
                bg-white
                p-5
                transition-all
                duration-300
                hover:border-red-500
                hover:bg-red-50
              "
            >
              <div className="rounded-xl bg-red-100 p-3">
                <Icon
                  size={20}
                  className="text-red-700"
                />
              </div>

              <span className="font-medium text-slate-700">
                {action.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default EmailActions;