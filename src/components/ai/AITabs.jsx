import React from "react";
import { motion } from "framer-motion";

const tabs = [
  "Overview",
  "Chat",
  "Email",
  "Analytics",
  "Reports",
  "Automation",
];

const AITabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="border-b border-red-100 bg-white px-8">
      <div className="flex gap-3 py-4 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => {
          const active = activeTab === tab;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="
relative
rounded-xl
px-5
py-2
text-sm
font-medium
transition-all
duration-300
hover:bg-red-50
"
>
              {active && (
                <motion.div
                  layoutId="tab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-700 to-red-600 shadow-lg shadow-red-500/20"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />
              )}

              <span
                className={`relative z-10 transition-colors duration-300 ${
                  active
                    ? "text-white"
                    : "text-slate-600 hover:text-red-700"
                }`}
              >
                {tab}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AITabs;