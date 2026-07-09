import {
  Tags,
  Boxes,
  Ruler,
  Building2,
  Settings,
  Barcode,
} from "lucide-react";

const settings = [
  {
    title: "Categories",
    description: "Manage inventory categories.",
    icon: Tags,
    color: "bg-red-100 text-red-700",
  },
  {
    title: "Brands",
    description: "Manage product brands.",
    icon: Building2,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Units",
    description: "Configure measurement units.",
    icon: Ruler,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Barcode",
    description: "Barcode & QR code settings.",
    icon: Barcode,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Stock Preferences",
    description: "Inventory behavior settings.",
    icon: Boxes,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "System Settings",
    description: "General inventory configuration.",
    icon: Settings,
    color: "bg-gray-100 text-gray-700",
  },
];

export default function SettingsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

      {settings.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="bg-white rounded-2xl shadow border p-6 hover:shadow-lg transition cursor-pointer"
          >

            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.color}`}
            >

              <Icon size={28} />

            </div>

            <h2 className="text-xl font-bold mt-5">

              {item.title}

            </h2>

            <p className="text-gray-500 mt-2">

              {item.description}

            </p>

          </div>

        );

      })}

    </div>
  );
}