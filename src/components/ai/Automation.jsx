import {
  Bot,
  Workflow,
  Zap,
  Clock,
  Plus,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const automations = [
  {
    title: "Purchase Approval",
    description: "Automatically route purchase requests for approval.",
    status: "Active",
  },
  {
    title: "Inventory Reorder",
    description: "Generate purchase orders when stock is low.",
    status: "Recommended",
  },
  {
    title: "Invoice Reminder",
    description: "Send payment reminder emails automatically.",
    status: "Active",
  },
  {
    title: "Daily ERP Report",
    description: "Email executive summary every morning.",
    status: "Scheduled",
  },
];

const Automation = () => {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-red-100 p-4">
            <Bot className="text-red-700" size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              AI Workflow Automation
            </h1>

            <p className="mt-2 text-slate-600">
              Automate repetitive ERP tasks using intelligent AI workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <button className="rounded-2xl border border-red-200 bg-white p-6 transition hover:bg-red-50">
          <Plus className="mb-3 text-red-700" />
          <h3 className="font-semibold text-slate-800">
            Create Workflow
          </h3>
        </button>

        <button className="rounded-2xl border border-red-200 bg-white p-6 transition hover:bg-red-50">
          <Workflow className="mb-3 text-red-700" />
          <h3 className="font-semibold text-slate-800">
            Workflow Builder
          </h3>
        </button>

        <button className="rounded-2xl border border-red-200 bg-white p-6 transition hover:bg-red-50">
          <Zap className="mb-3 text-red-700" />
          <h3 className="font-semibold text-slate-800">
            AI Suggestions
          </h3>
        </button>

        <button className="rounded-2xl border border-red-200 bg-white p-6 transition hover:bg-red-50">
          <Clock className="mb-3 text-red-700" />
          <h3 className="font-semibold text-slate-800">
            Scheduled Jobs
          </h3>
        </button>
      </div>

      {/* Existing Automations */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <Sparkles className="text-red-700" />

          <h2 className="text-xl font-semibold text-slate-800">
            Existing Automations
          </h2>
        </div>

        <div className="space-y-4">
          {automations.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-red-100 bg-red-50 p-5 lg:flex-row lg:items-center"
            >
              <div>
                <h3 className="font-semibold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="rounded-full bg-white px-4 py-1 text-sm font-medium text-red-700">
                  {item.status}
                </span>

                <button className="flex items-center gap-2 text-red-700 hover:text-red-600">
                  Manage

                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendation */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <CheckCircle2 className="text-red-700" />

          <h2 className="text-xl font-semibold text-slate-800">
            AI Recommendation
          </h2>
        </div>

        <div className="rounded-2xl border border-dashed border-red-200 bg-red-50 p-8">
          <h3 className="font-semibold text-red-700">
            Recommended Automation
          </h3>

          <p className="mt-3 text-slate-600">
            AI detected repeated manual inventory updates. Create an automatic
            low-stock replenishment workflow to save approximately 8 hours per
            week.
          </p>

          <button className="mt-6 rounded-xl bg-red-700 px-6 py-3 text-white transition hover:bg-red-600">
            Create Automation
          </button>
        </div>
      </div>

      {/* Workflow Canvas */}

      <div className="rounded-3xl border border-dashed border-red-200 bg-white p-20 text-center">
        <Workflow
          className="mx-auto mb-4 text-red-600"
          size={48}
        />

        <h3 className="text-xl font-semibold text-slate-800">
          Visual Workflow Builder
        </h3>

        <p className="mt-3 text-slate-600">
          Drag-and-drop workflow designer and AI automation builder will appear
          here.
        </p>
      </div>
    </div>
  );
};

export default Automation;