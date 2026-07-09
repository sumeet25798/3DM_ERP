import {
  Wallet,
  Landmark,
  HandCoins,
  Receipt,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import { accountsKPI } from "../../../data/accountsData";

const icons = [
  Wallet,
  Landmark,
  HandCoins,
  Receipt,
  TrendingUp,
  TrendingDown,
];

const colors = {
  green: "bg-green-100 text-green-600",
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
  yellow: "bg-yellow-100 text-yellow-600",
  indigo: "bg-indigo-100 text-indigo-600",
  red: "bg-red-100 text-red-600",
};

export default function KPICards() {

  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-6">

      {accountsKPI.map((card,index)=>{

        const Icon=icons[index];

        return(

          <div
            key={index}
            className="bg-white rounded-2xl shadow border p-5 hover:shadow-md transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-sm text-gray-500">

                  {card.title}

                </p>

                <h2 className="text-3xl font-bold mt-2">

                  {card.value}

                </h2>

              </div>

              <div className={`p-4 rounded-xl ${colors[card.color]}`}>

                <Icon size={28}/>

              </div>

            </div>

          </div>

        );

      })}

    </div>

  );

}