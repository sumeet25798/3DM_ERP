import React from "react";
import { motion } from "framer-motion";
import { UserCircle } from "lucide-react";

import AIAvatar from "./AIAvatar";

/* ==========================================================
   Component
========================================================== */

const ChatMessage = ({ message }) => {
  const isAI = message.sender === "assistant";

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
      }}
      className={`flex w-full ${
        isAI ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`flex max-w-[88%] items-end gap-3 ${
          isAI ? "" : "flex-row-reverse"
        }`}
      >
        {/* Avatar */}

        <div className="shrink-0">
          {isAI ? (
            <AIAvatar size="sm" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-500 shadow-md">
              <UserCircle
                size={22}
                className="text-white"
              />
            </div>
          )}
        </div>

        {/* Message */}

        <div className="flex flex-col">

                    {/* Message Bubble */}

          <motion.div
            whileHover={{
              y: -2,
            }}
            transition={{
              duration: 0.2,
            }}
            className={`relative rounded-3xl px-5 py-4 shadow-lg border transition-all duration-300 ${
              isAI
                ? "rounded-bl-md border-red-100 bg-white"
                : "rounded-br-md border-red-500/30 bg-gradient-to-br from-red-600 to-red-500 text-white"
            }`}
          >
            {/* AI Label */}

            {isAI && (
              <div className="mb-3 flex items-center gap-2">

                <span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-red-700">
                  AI Assistant
                </span>

              </div>
            )}

            {/* Message Content */}

            <div
              className={`whitespace-pre-wrap break-words text-[15px] leading-7 ${
                isAI ? "text-slate-700" : "text-white"
              }`}
            >
              {message.text}
            </div>

          </motion.div>

          {/* Time */}

          <span
            className={`mt-2 text-xs ${
              isAI
                ? "pl-2 text-slate-500"
                : "pr-2 text-right text-slate-500"
            }`}
          >
            {message.time || "Now"}
          </span>


                    {/* Message Actions */}

          {isAI && (
            <div className="mt-3 flex items-center gap-2">

              <button
                type="button"
                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-slate-600 transition-all duration-300 hover:bg-red-50 hover:border-red-500 hover:text-red-700"
                onClick={() =>
                  navigator.clipboard.writeText(message.text)
                }
              >
                Copy
              </button>

              <button
                type="button"
                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-slate-600 transition-all duration-300 hover:bg-red-50 hover:border-red-500 hover:text-red-700"
              >
                👍 Helpful
              </button>

              <button
                type="button"
                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-slate-600 transition-all duration-300 hover:bg-red-50 hover:border-red-500 hover:text-red-700"
              >
                👎 Improve
              </button>

            </div>
          )}

        </div>

      </div>

    </motion.div>

  );
};

export default ChatMessage;