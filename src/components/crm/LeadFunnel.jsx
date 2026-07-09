import { leadSources } from "../../data/crmData";

export default function LeadFunnel() {
  const maxLead = Math.max(...leadSources.map(item => item.leads));

  return (
    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Lead Sources
          </h2>

          <p className="text-gray-500 text-sm">
            Lead generation by source
          </p>

        </div>

      </div>

      <div className="space-y-5">

        {leadSources.map((item) => (

          <div key={item.source}>

            <div className="flex justify-between mb-2">

              <span className="font-medium">

                {item.source}

              </span>

              <span className="font-semibold">

                {item.leads}

              </span>

            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">

              <div
                className={`${item.color} h-3 rounded-full transition-all duration-700`}
                style={{
                  width: `${(item.leads / maxLead) * 100}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}