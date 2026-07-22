import {
  FileText,
  Download,
  FileSpreadsheet,
  FileBarChart,
  Sparkles,
  Calendar,
  ArrowRight,
} from "lucide-react";

const reports = [
  "Sales Report",
  "Inventory Report",
  "Production Report",
  "Financial Report",
  "HR Report",
  "Project Status",
];

const ReportGenerator = () => {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-red-100 p-4">
            <FileBarChart className="text-red-700" size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              AI Report Generator
            </h1>

            <p className="mt-2 text-slate-600">
              Generate professional ERP reports with AI-powered insights.
            </p>
          </div>
        </div>
      </div>

      {/* Report Templates */}

      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-700">
          Report Templates
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <button
              key={report}
              className="rounded-2xl border border-red-200 bg-white p-6 text-left transition hover:border-red-500 hover:bg-red-50"
            >
              <div className="flex items-center gap-3">
                <FileText className="text-red-700" size={20} />

                <span className="font-medium text-slate-800">
                  {report}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* AI Prompt */}

      <div className="rounded-3xl border border-red-200 bg-white p-6">
        <label className="mb-3 block font-semibold text-slate-700">
          Describe the report you want
        </label>

        <textarea
          rows={6}
          placeholder="Example:
Generate an inventory report for this month highlighting low-stock items, top-selling products, and warehouse utilization."
          className="w-full rounded-2xl border border-red-200 bg-red-50 p-5 outline-none focus:border-red-500"
        />

        <div className="mt-6 flex flex-wrap gap-4">
          <button className="flex items-center gap-2 rounded-xl bg-red-700 px-6 py-3 text-white hover:bg-red-600">
            <Sparkles size={18} />
            Generate Report
          </button>

          <button className="flex items-center gap-2 rounded-xl border border-red-200 px-6 py-3 hover:bg-red-50">
            <Calendar size={18} />
            Schedule Report
          </button>
        </div>
      </div>

      {/* Export Options */}

      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-700">
          Export Options
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">
            <FileText className="mb-3 text-red-700" />
            PDF Report
          </button>

          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">
            <FileSpreadsheet className="mb-3 text-red-700" />
            Excel Report
          </button>

          <button className="rounded-2xl border border-red-200 bg-white p-6 hover:bg-red-50">
            <Download className="mb-3 text-red-700" />
            Download History
          </button>
        </div>
      </div>

      {/* AI Summary */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <Sparkles className="text-red-700" />

          <h2 className="text-xl font-semibold text-slate-800">
            AI Executive Summary
          </h2>
        </div>

        <div className="rounded-2xl border border-dashed border-red-200 bg-red-50 p-8">
          <p className="text-slate-600">
            AI-generated report summary and key business insights will appear
            here after report generation.
          </p>
        </div>
      </div>

      {/* Preview */}

      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            Report Preview
          </h2>

          <button className="flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2 text-white hover:bg-red-600">
            Open Full Report
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="rounded-2xl border border-dashed border-red-200 bg-red-50 p-16 text-center text-slate-500">
          Generated report preview will appear here...
        </div>
      </div>
    </div>
  );
};

export default ReportGenerator;