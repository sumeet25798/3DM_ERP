import {
  Brain,
  CheckCircle2,
} from "lucide-react";

const insights = [
  "Duplicate component detected in Loader BOM.",
  "Potential cost reduction of 6.8% identified.",
  "Alternate supplier available for Battery Pack.",
  "Material shortage predicted for next production cycle.",
];

export default function AIInsights() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex items-center gap-3 mb-6">

        <Brain
          className="text-red-700"
          size={28}
        />

        <div>

          <h2 className="text-2xl font-bold">

            AI Insights

          </h2>

          <p className="text-gray-500 text-sm">

            Smart recommendations

          </p>

        </div>

      </div>

      <div className="space-y-4">

        {insights.map((item, index) => (

          <div
            key={index}
            className="flex gap-3 items-start"
          >

            <CheckCircle2
              size={18}
              className="text-green-600 mt-1"
            />

            <p className="text-gray-700">

              {item}

            </p>

          </div>

        ))}

      </div>

    </div>

  );
}