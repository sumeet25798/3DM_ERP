import React from "react";
import { motion } from "framer-motion";
import AIAvatar from "./AIAvatar";

const Dot = ({ delay }) => (
  <motion.span
    animate={{
      y: [0, -6, 0],
      opacity: [0.4, 1, 0.4],
    }}
    transition={{
      duration: 0.8,
      repeat: Infinity,
      delay,
    }}
    className="h-2.5 w-2.5 rounded-full bg-red-600"
  />

  
);

const TypingIndicator = ({
  text = "3D Magic Copilot is thinking...",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      className="flex items-end gap-4"
    >
      <AIAvatar size="sm" />

      <div className="max-w-md rounded-3xl rounded-bl-md border border-red-200 bg-white px-5 py-4 shadow-md 
transition-all
duration-300">

{/* <div className="mb-2">
  <span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-red-700">
    AI Assistant
  </span>
</div> */}

        <div className="flex items-center gap-3">
          

          <div className="flex gap-1">

            <Dot delay={0} />

            <Dot delay={0.2} />

            <Dot delay={0.4} />

          </div>

          <span className="text-sm text-slate-600">
            {text}
          </span>

        </div>

      </div>
    </motion.div>
  );
};

export default TypingIndicator;