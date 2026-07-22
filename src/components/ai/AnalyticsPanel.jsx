import {
  BarChart3,
  TrendingUp,
  Activity,
  Brain,
  ArrowUpRight,
} from "lucide-react";

const insights = [
  {
    title: "Revenue Trend",
    value: "+18.4%",
    description: "Revenue has increased compared to last month.",
    icon: TrendingUp,
  },
  {
    title: "Inventory Efficiency",
    value: "92%",
    description: "Inventory turnover remains within the optimal range.",
    icon: Activity,
  },
  {
    title: "Production Performance",
    value: "87%",
    description: "Production efficiency is above the monthly target.",
    icon: BarChart3,
  },
];

const AnalyticsPanel = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-red-100 p-4">
            <Brain className="text-red-700" size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              AI Analytics
            </h1>

            <p className="mt-2 text-slate-600">
              AI-powered insights and business analytics for your ERP.
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {insights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="rounded-xl bg-red-100 p-3">
                  <Icon className="text-red-700" size={22} />
                </div>

                <ArrowUpRight
                  className="text-red-600"
                  size={18}
                />
              </div>

              <h3 className="text-lg font-semibold text-slate-800">
                {item.title}
              </h3>

              <p className="mt-2 text-3xl font-bold text-red-700">
                {item.value}
              </p>

              <p className="mt-3 text-sm text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* AI Insights */}
      <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800">
          AI Business Insights
        </h2>

        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <h3 className="font-semibold text-red-700">
              📈 Sales Opportunity
            </h3>

            <p className="mt-2 text-slate-600">
              AI predicts a potential increase in sales over the next quarter
              based on current order trends.
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <h3 className="font-semibold text-red-700">
              📦 Inventory Optimization
            </h3>

            <p className="mt-2 text-slate-600">
              Some materials are approaching reorder levels. AI recommends
              placing purchase orders within the next 3 days.
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <h3 className="font-semibold text-red-700">
              ⚙ Production Forecast
            </h3>

            <p className="mt-2 text-slate-600">
              Manufacturing capacity is expected to remain stable. Resource
              allocation can be optimized for improved throughput.
            </p>
          </div>
        </div>
      </div>

      {/* Placeholder for Charts */}
      <div className="rounded-3xl border border-dashed border-red-200 bg-white p-20 text-center">
        <BarChart3
          className="mx-auto mb-4 text-red-600"
          size={48}
        />

        <h3 className="text-xl font-semibold text-slate-800">
          Interactive Analytics Charts
        </h3>

        <p className="mt-3 text-slate-600">
          Charts, trends, forecasts, and predictive analytics will be displayed
          here.
        </p>
      </div>
    </div>
  );
};

export default AnalyticsPanel;