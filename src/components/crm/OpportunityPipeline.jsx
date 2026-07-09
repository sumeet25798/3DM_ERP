import { opportunities } from "../../data/crmData";

const stages = [
  "New",
  "Qualified",
  "Quotation",
  "Negotiation",
  "Won",
];

export default function OpportunityPipeline() {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Opportunity Pipeline
        </h2>

        <p className="text-gray-500 text-sm">
          Current sales opportunities
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">

        {stages.map((stage) => (

          <div
            key={stage}
            className="bg-gray-50 rounded-xl p-4 min-h-[380px]"
          >

            <div className="font-bold text-center mb-4 text-red-700">

              {stage}

            </div>

            <div className="space-y-3">

              {opportunities
                .filter((item) => item.stage === stage)
                .map((item) => (

                  <div
                    key={item.id}
                    className="bg-white rounded-lg border shadow-sm p-3 hover:shadow-md transition"
                  >

                    <h4 className="font-semibold">

                      {item.company}

                    </h4>

                    <p className="text-sm text-gray-500">

                      Deal Value

                    </p>

                    <p className="font-bold text-green-600">

                      {item.value}

                    </p>

                    <div className="mt-3">

                      <div className="flex justify-between text-xs mb-1">

                        <span>Probability</span>

                        <span>{item.probability}</span>

                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2">

                        <div
                          className="bg-red-700 h-2 rounded-full"
                          style={{
                            width: item.probability,
                          }}
                        />

                      </div>

                    </div>

                  </div>

                ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}