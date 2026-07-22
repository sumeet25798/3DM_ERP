import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import logo from "../../../public/logo.jpg";

const AIAvatar = ({
  size = "md",
  status = "online",
}) => {
  const sizes = {
    sm: {
      wrapper: "h-10 w-10",
      icon: 20,
    },
    md: {
      wrapper: "h-14 w-14",
      icon: 28,
    },
    lg: {
      wrapper: "h-20 w-20",
      icon: 38,
    },
  };

  const current = sizes[size] || sizes.md;

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      whileHover={{
        scale: 1.05,
      }}
      className="relative"
    >
      {/* Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="absolute inset-0 rounded-full bg-red-500/20 blur-xl"
      />

      {/* Avatar */}

      <div
        className={`relative flex ${current.wrapper} items-center justify-center rounded-full border border-red-200 bg-white shadow-lg shadow-red-500/20`}
      >
      <img
  src={logo}
  alt="3D Magic"
  className={`object-contain ${
    size === "sm"
      ? "h-6 w-6"
      : size === "lg"
      ? "h-12 w-12"
      : "h-8 w-8"
  }`}
/>
      </div>

      {/* Sparkle */}

      <motion.div
        animate={{
          y: [-2, 3, -2],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute -right-1 -top-1"
      >
        <Sparkles
          size={16}
          className="text-yellow-400"
        />
      </motion.div>

      {/* Online Status */}

      {status === "online" && (
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500"
        />
      )}
    </motion.div>
  );
};

export default AIAvatar;