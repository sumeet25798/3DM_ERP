import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Sparkles,
  MessageSquare,
  Activity,
  Database,
  Factory,
  Boxes,
  ClipboardCheck,
  DollarSign,
  Users,
  ArrowRight,
} from "lucide-react";

import AIAvatar from "./AIAvatar";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

/* ==========================================================
   Suggested Prompts
========================================================== */

const modulePrompts = {
  Dashboard: [
    "Give me today's executive summary",
    "Summarize business health",
    "Show pending approvals",
    "What needs my attention today?",
  ],

  Inventory: [
    "Show low stock materials",
    "Summarize warehouse utilization",
    "Generate inventory report",
    "Predict next week's stock demand",
  ],

  Manufacturing: [
    "Production efficiency summary",
    "Delayed work orders",
    "Machine utilization",
    "Generate production report",
  ],

  BOM: [
    "Pending BOM approvals",
    "Material cost analysis",
    "Latest BOM revisions",
    "Compare BOM revisions",
  ],

  Quality: [
    "Open NCR summary",
    "Inspection report",
    "CAPA status",
    "Quality trend analysis",
  ],

  CRM: [
    "Hot leads",
    "Sales opportunities",
    "Customer follow-up",
    "Lead conversion summary",
  ],

  Accounts: [
    "Outstanding invoices",
    "Cash flow summary",
    "GST report",
    "Expense analysis",
  ],

  Finance: [
    "Budget variance",
    "Revenue forecast",
    "Expense optimization",
    "Financial dashboard",
  ],

  HR: [
    "Attendance summary",
    "Leave approvals",
    "Employee analytics",
    "Training recommendations",
  ],

  Projects: [
    "Project health",
    "Upcoming milestones",
    "Project risks",
    "Resource allocation",
  ],
};

/* ==========================================================
   Initial AI Greeting
========================================================== */

const createGreeting = (module) => ({
  id: 1,
  sender: "assistant",
  time: "Now",
  text: `Welcome to 3D Magic Copilot.

I've automatically detected that you're currently working in the ${module} module.

I'm ready to analyze your data, generate reports, answer questions, recommend actions, and help automate workflows.`,
});

/* ==========================================================
   AI Status
========================================================== */

const statusConfig = {
  ready: {
    text: "AI Ready",
    color: "text-red-600",
    dot: "bg-red-600",
  },

  thinking: {
    text: "Analyzing...",
    color: "text-red-600",
    dot: "bg-red-400 animate-pulse",
  },
};

const SuggestedPrompt = ({ text, onClick }) => (
  <motion.button
    whileHover={{
      y: -2,
      scale: 1.02,
    }}
    whileTap={{
      scale: 0.98,
    }}
    onClick={() => onClick(text)}
    className="group flex w-full items-center justify-between rounded-2xl border border-red-200 bg-white px-5 py-4 text-left transition hover:border-red-500 hover:bg-red-50"
  >
    <span className="text-sm text-slate-700">
      {text}
    </span>

    <ArrowRight
      size={16}
      className="text-red-500 transition group-hover:text-red-700"
    />
  </motion.button>
);

/* ==========================================================
   Component
========================================================== */

const ChatContainer = ({ module }) => {
  const bottomRef = useRef(null);

  const [messages, setMessages] = useState([
    createGreeting(module),
  ]);

  const [typing, setTyping] = useState(false);

  const prompts = useMemo(() => {
    return modulePrompts[module] || modulePrompts.Dashboard;
  }, [module]);

  useEffect(() => {
    setMessages([
      createGreeting(module),
    ]);
  }, [module]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

const handlePromptClick = (prompt) => {

    const userMessage = {
        id: Date.now(),
        sender: "user",
        text: prompt,
        time: "Now",
    };

    setMessages((prev) => [...prev, userMessage]);

    setTyping(true);

    setTimeout(() => {

        setTyping(false);

        setMessages((prev) => [
            ...prev,
            {
                id: Date.now() + 1,
                sender: "assistant",
                time: "Now",
                text:
                    "This is a simulated AI response. Once the backend is connected, 3D Magic Copilot will analyze live ERP data, understand the current module automatically, and generate intelligent recommendations, reports, analytics, and workflow suggestions.",
            },
        ]);

    }, 1600);

};

  return (
    <motion.section
      initial={{
        opacity: 0,
        x: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      className="flex h-full min-h-[760px] flex-col overflow-hidden rounded-3xl border border-red-200 bg-white shadow-xl">
      {/* =======================================
          Header
      ======================================= */}

      <div className="border-b border-red-100 p-6">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <AIAvatar />

            <div>

              <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-800">

                <BrainCircuit
                  size={20}
                  className="text-red-600"
                />

                3D Magic Copilot

              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Context:
                <span className="ml-2 text-red-600">
                  {module}
                </span>
              </p>

            </div>

          </div>

          <div className="flex items-center gap-2">

            <span
              className={`h-2.5 w-2.5 rounded-full ${statusConfig.ready.dot}`}
            />

            <span
              className={`text-sm font-medium ${statusConfig.ready.color}`}
            >
              {statusConfig.ready.text}
            </span>

          </div>

        </div>

      </div>

      {/* =======================================
          Welcome Section
      ======================================= */}

      <div className="border-b border-red-100 p-6">

        <div className="flex items-start gap-4">

          <div className="rounded-2xl bg-red-50 p-3">

            <Sparkles
              className="text-red-600"
              size={24}
            />

          </div>

          <div>

            <h3 className="text-xl font-semibold text-slate-800">
              How can I help you today?
            </h3>

            <p className="mt-2 leading-7 text-slate-600">
              I already know you're working inside the{" "}
              <span className="font-medium text-red-600">
                {module}
              </span>{" "}
              module, so every answer will be generated with that
              context automatically.
            </p>

          </div>

        </div>

        <div className="mt-8 grid gap-3">

          {prompts.map((prompt) => (
            <SuggestedPrompt
              key={prompt}
              text={prompt}
              onClick={handlePromptClick}
            />
          ))}

        </div>

      </div>

            {/* =======================================
          Conversation Area
      ======================================= */}

      <div className="flex-1 overflow-y-auto px-6 py-5">

        <div className="space-y-5">

          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
            />
          ))}

          {typing && <TypingIndicator />}

          <div ref={bottomRef} />

        </div>

      </div>

      {/* =======================================
          AI Insight Cards
      ======================================= */}

      <div className="border-t border-red-100 bg-red-50/40 px-6 py-5">

        <div className="mb-5 flex items-center gap-2">

          <Activity
            size={18}
            className="text-red-600"
          />

          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
            Live AI Insights
          </h3>

        </div>

        <div className="grid gap-4 lg:grid-cols-3">

          <motion.div
            whileHover={{
              y: -4,
            }}
            className="rounded-2xl border border-red-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-red-50 p-3">
                <Database
                  size={22}
                  className="text-red-600"
                />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Active Module
                </p>

                <h4 className="mt-1 text-lg font-semibold text-slate-800">
                  {module}
                </h4>

              </div>

            </div>
          </motion.div>

          <motion.div
            whileHover={{
              y: -4,
            }}
            className="rounded-2xl border border-red-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-red-50 p-3">

                <Factory
                  size={22}
                  className="text-red-600"
                />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Context Engine
                </p>

                <h4 className="mt-1 text-lg font-semibold text-slate-800">
                  Active
                </h4>

              </div>

            </div>
          </motion.div>

          <motion.div
            whileHover={{
              y: -4,
            }}
            className="rounded-2xl border border-red-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-red-50 p-3">

                <Sparkles
                  size={22}
                  className="text-red-600"
                />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  AI Confidence
                </p>

                <h4 className="mt-1 text-lg font-semibold text-slate-800">
                  98.4%
                </h4>

              </div>

            </div>
          </motion.div>

        </div>

      </div>


      {/* =======================================
          Chat Input
      ======================================= */}

      <div className="border-t border-red-100 bg-white p-5">

        <ChatInput
          onSend={(text) => {

            if (!text.trim()) return;

            const userMessage = {
              id: Date.now(),
              sender: "user",
              text,
              time: "Now",
            };

            setMessages((prev) => [
              ...prev,
              userMessage,
            ]);

            setTyping(true);

            setTimeout(() => {

              setTyping(false);

              setMessages((prev) => [
                ...prev,
                {
                  id: Date.now() + 1,
                  sender: "assistant",
                  time: "Now",
                  text:
                    "Backend integration pending. Once connected, I'll understand your ERP context, retrieve live business data, generate reports, answer questions, and automate workflows intelligently.",
                },
              ]);

            }, 1800);

          }}
        />

      </div>

    </motion.section>

  );

};

export default ChatContainer;