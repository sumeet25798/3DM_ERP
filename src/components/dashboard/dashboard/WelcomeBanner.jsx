import {
  CalendarDays,
  Clock3,
  Factory,
  Activity,
} from "lucide-react";

export default function WelcomeBanner() {

  return (

    <div className="bg-gradient-to-r from-[#6A0E0E] to-[#8B1515] rounded-3xl text-white p-8 shadow-xl">

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Left */}

        <div>

          <h2 className="text-4xl font-bold">

            Good Morning, Lakshya 👋

          </h2>

          <p className="mt-4 text-red-100 text-lg leading-8">

            Welcome to the 3D Magic ERP Executive Dashboard.

            Monitor manufacturing, inventory, finance,
            production and quality from one place.

          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <div className="bg-white/10 px-4 py-3 rounded-xl flex items-center gap-2">

              <CalendarDays size={18}/>

              08 July 2026

            </div>

            <div className="bg-white/10 px-4 py-3 rounded-xl flex items-center gap-2">

              <Clock3 size={18}/>

              Morning Shift

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-white/10 rounded-2xl p-5">

            <Factory size={28}/>

            <p className="mt-4 text-red-100">

              Plant Status

            </p>

            <h3 className="text-2xl font-bold">

              Operational

            </h3>

          </div>

          <div className="bg-white/10 rounded-2xl p-5">

            <Activity size={28}/>

            <p className="mt-4 text-red-100">

              AI Health Score

            </p>

            <h3 className="text-2xl font-bold">

              96%

            </h3>

          </div>

          <div className="bg-white/10 rounded-2xl p-5">

            <p className="text-red-100">

              Dispatch Today

            </p>

            <h3 className="text-4xl font-bold mt-3">

              18

            </h3>

          </div>

          <div className="bg-white/10 rounded-2xl p-5">

            <p className="text-red-100">

              Active Users

            </p>

            <h3 className="text-4xl font-bold mt-3">

              74

            </h3>

          </div>

        </div>

      </div>

    </div>

  );

}