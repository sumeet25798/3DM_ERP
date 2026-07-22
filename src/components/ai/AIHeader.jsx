import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,

} from "lucide-react";
import logo from "../../../public/logo.png";

const AIHeader = ({ module, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between border-b border-red-100 bg-white px-8 py-5 backdrop-blur-xl"
    >
      <div className="flex items-center gap-5">
        <button
          onClick={onBack}
          className="rounded-xl border-red-200 bg-red-50 p-3 transition hover:border-red-500 hover:bg-red-100"
        >
          <ArrowLeft size={20} className="text-red-700" />
        </button>

       <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 bg-white shadow-sm">
  <img
    src={logo}
    alt="3D Magic"
    className="h-13 w-12 object-contain"
  />
</div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            3D Magic Copilot
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            AI Workspace • {module}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2">
        <Sparkles size={18} className="text-red-600" />
        <span className="text-sm text-red-700">
          AI Ready
        </span>
      </div>
    </motion.div>
  );
};

export default AIHeader;