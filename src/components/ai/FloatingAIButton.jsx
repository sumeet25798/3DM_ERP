import { Bot, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingAIButton({ onClick }) {
  return (
    <motion.button
      initial={{
        opacity: 0,
        scale: 0.8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      whileHover={{
        scale: 1.08,
      }}
      whileTap={{
        scale: 0.95,
      }}
      transition={{
        duration: 0.35,
      }}
      onClick={onClick}
      className="
        fixed
        bottom-8
        right-8
        z-[999]
        group
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          inset-0
          rounded-full
          bg-red-600
          blur-xl
          opacity-40
          group-hover:opacity-70
          transition
        "
      />

      {/* Main Button */}
      <div
        className="
          relative
          w-16
          h-16
          rounded-full
          bg-gradient-to-br
          from-red-700
          via-red-600
          to-red-500
          shadow-2xl
          flex
          items-center
          justify-center
          text-white
          border-4
          border-white
        "
      >
        <Bot size={30} />

        {/* Sparkle */}
        <Sparkles
          size={14}
          className="
            absolute
            top-2
            right-2
            text-yellow-300
          "
        />
      </div>

      {/* Tooltip */}
      <div
        className="
          absolute
          right-20
          top-1/2
          -translate-y-1/2
          opacity-0
          group-hover:opacity-100
          transition
          pointer-events-none
        "
      >
        <div
          className="
            whitespace-nowrap
            bg-slate-900
            text-white
            text-sm
            px-4
            py-2
            rounded-xl
            shadow-lg
          "
        >
          Open 3D Magic Copilot
        </div>
      </div>
    </motion.button>
  );
}