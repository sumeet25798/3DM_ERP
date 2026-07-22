import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Paperclip,
  Mic,
} from "lucide-react";

/* ==========================================================
   Component
========================================================== */

const ChatInput = ({ onSend }) => {
  const [message, setMessage] = useState("");

  const textareaRef = useRef(null);

  /* ==========================================================
     Send Message
  ========================================================== */

  const sendMessage = () => {
    const text = message.trim();

    if (!text) return;

    onSend(text);

    setMessage("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "48px";
    }
  };

  /* ==========================================================
     Handle Enter
  ========================================================== */

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  /* ==========================================================
     Auto Resize
  ========================================================== */

  const handleChange = (e) => {
    setMessage(e.target.value);

    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "48px";
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="rounded-3xl border border-red-200 bg-white p-4 shadow-lg"
    >
      <div className="flex items-end gap-3">


              {/* Attachment */}

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-100 hover:border-red-500
          "
        >
          <Paperclip size={20} />
        </motion.button>

        {/* Input */}

        <textarea
          ref={textareaRef}
          rows={1}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={`Ask 3D Magic Copilot about your current module...`}
          className="
            max-h-40
            min-h-[48px]
            flex-1
            resize-none
            overflow-y-auto
            rounded-2xl
            border
            border-red-200
            bg-red-50
            px-5
            py-3
            text-sm
            text-slate-800
            scrollbar-hide
            outline-none
            transition-all
            duration-300
            placeholder:text-slate-400
            focus:border-red-500
            focus:ring-2
            focus:ring-red-500/20
          "
        />

        {/* Voice */}

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-100 hover:border-red-500 hover:text-red-700"
        >
          <Mic size={20} />
        </motion.button>

        {/* Send */}

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          type="button"
          onClick={sendMessage}
          disabled={!message.trim()}
          className={`
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            transition-all
            duration-300

            ${
              message.trim()
                ? "bg-red-700 text-white hover:bg-red-600 shadow-lg shadow-red-500/30"
                : "bg-red-100 text-red-300 cursor-not-allowed"
            }
          `}
        >
          <Send size={20} />
        </motion.button>

      </div>

            {/* =======================================
          Footer
      ======================================= */}

      <div className="mt-4 flex flex-col gap-2 border-t border-red-100 pt-3 md:flex-row md:items-center md:justify-between">

        <p className="text-xs text-slate-600">
          3D Magic Copilot understands your current ERP module automatically
          and provides context-aware responses.
        </p>

        <div className="flex items-center gap-4 text-xs text-slate-600">

          <span>
            <kbd className="rounded border border-red-200 bg-red-50 px-2 py-1 text-red-700">
              Enter
            </kbd>{" "}
            Send
          </span>

          <span>
            <kbd className="rounded border border-red-200 bg-red-50 px-2 py-1 text-red-700">
              Shift + Enter
            </kbd>{" "}
            New Line
          </span>

        </div>

      </div>

    </motion.div>

  );
};

export default ChatInput;