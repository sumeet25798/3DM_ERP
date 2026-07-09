import {
  Users,
  Package,
  Factory,
  ClipboardList,
  ShieldCheck,
  Wallet,
  UserCog,
  FolderKanban,
} from "lucide-react";

const modules = [

  {
    title: "CRM",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },

  {
    title: "Inventory",
    icon: Package,
    color: "bg-green-100 text-green-600",
  },

  {
    title: "Manufacturing",
    icon: Factory,
    color: "bg-red-100 text-red-600",
  },

  {
    title: "Production",
    icon: ClipboardList,
    color: "bg-orange-100 text-orange-600",
  },

  {
    title: "Quality",
    icon: ShieldCheck,
    color: "bg-purple-100 text-purple-600",
  },

  {
    title: "Accounts",
    icon: Wallet,
    color: "bg-yellow-100 text-yellow-600",
  },

  {
    title: "HR",
    icon: UserCog,
    color: "bg-cyan-100 text-cyan-600",
  },

  {
    title: "Projects",
    icon: FolderKanban,
    color: "bg-pink-100 text-pink-600",
  },

];

export default function QuickAccess() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">

          Quick Module Access

        </h2>

        <p className="text-gray-500">

          Frequently used ERP modules

        </p>

      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-5">

        {modules.map((module) => {

          const Icon = module.icon;

          return (

            <div
              key={module.title}
              className="cursor-pointer rounded-2xl border hover:shadow-lg transition p-5 flex flex-col items-center gap-4 hover:-translate-y-1"
            >

              <div className={`p-4 rounded-2xl ${module.color}`}>

                <Icon size={30} />

              </div>

              <h3 className="font-semibold text-center">

                {module.title}

              </h3>

            </div>

          );

        })}

      </div>

    </div>

  );

}