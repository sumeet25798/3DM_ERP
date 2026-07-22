import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Cpu,
} from "lucide-react";
import logo from "../../../public/logo.png";

const AIWorkspaceLoader = () => {
  return (
    <div className="relative flex h-full min-h-[700px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-white via-red-50 to-white">

      {/* Background Glow */}
      <motion.div
        className="absolute h-96 w-96 rounded-full bg-red-500/15 blur-[120px]"
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute h-80 w-80 rounded-full bg-red-700/10 blur-[120px]"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.2, 0.5],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
      />

      <div className="relative z-10 flex flex-col items-center">

        <motion.div
          animate={{ rotate: 0 }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative"
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-red-200 bg-white shadow-2xl shadow-red-500/20 backdrop-blur-xl">

           <img
  src={logo}
  alt="3D Magic"
  className="h-16 w-16 object-contain"
/>

          </div>

          <motion.div
            className="absolute -top-3 left-1/2 -translate-x-1/2"
            animate={{
              y: [-6, 6, -6],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
          >
            <Sparkles
              className="text-red-500"
              size={20}
            />
          </motion.div>

          <motion.div
            className="absolute bottom-0 right-0"
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
            }}
          >
            <Cpu
              className="text-red-400"
              size={18}
            />
          </motion.div>

        </motion.div>

        <motion.h2
          className="mt-10 text-3xl font-bold text-slate-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          3D Magic Copilot
        </motion.h2>

        <motion.p
          className="mt-3 text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .3 }}
        >
          Preparing your AI workspace...
        </motion.p>

        <div className="mt-10 h-2 w-72 overflow-hidden rounded-full bg-red-100">

          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-red-600 via-red-500 to-red-400"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 2.2,
              ease: "easeInOut",
            }}
          />

        </div>

      </div>

    </div>
  );
};

export default AIWorkspaceLoader;