import { kpiCards } from "../../data/crmData";

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

      {kpiCards.map((card) => {

        const Icon = card.icon;

        return (

          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-sm border hover:shadow-lg transition-all duration-300 p-6 flex justify-between items-center"
          >

            <div>

              <p className="text-gray-500 text-sm font-medium">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {card.value}
              </h2>

            </div>

            <div
              className={`${card.bg} ${card.color} p-4 rounded-xl`}
            >

              <Icon size={30} />

            </div>

          </div>

        );

      })}

    </div>
  );
}