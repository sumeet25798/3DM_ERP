import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import logo from "../../../public/logo.png";

const AILoader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">

      {/* Animated Logo */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        {/* Glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="absolute inset-0 rounded-full bg-red-500/20 blur-2xl"
        />

        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-red-200 bg-white shadow-xl shadow-red-500/20">
          <img
            src={logo}
            alt="3D Magic"
            className="h-12 w-12 object-contain"
          />
        </div>

        {/* Sparkle */}
        <motion.div
          animate={{
            y: [-4, 4, -4],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="absolute -right-2 -top-2"
        >
          <Sparkles
            size={18}
            className="text-yellow-400"
          />
        </motion.div>
      </motion.div>

      {/* Text */}
      <h2 className="mt-8 text-2xl font-bold text-slate-800">
        Generating Email...
      </h2>

      <p className="mt-2 text-slate-500">
        3D Magic Copilot is preparing your email.
      </p>

      {/* Progress Bar */}
      <div className="mt-8 h-2 w-72 overflow-hidden rounded-full bg-red-100">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-red-600 via-red-500 to-red-400"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: 2,
            ease: "easeInOut",
          }}
        />
      </div>

    </div>
  );
};

export default AILoader;