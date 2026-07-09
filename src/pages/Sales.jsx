import { ShoppingCart, FileText, Receipt, IndianRupee } from "lucide-react";

const Sales = () => {
  const cards = [
    {
      title: "Sales Orders",
      value: "142",
      icon: <ShoppingCart size={30} className="text-green-600" />,
      color: "bg-green-100",
    },
    {
      title: "Quotations",
      value: "58",
      icon: <FileText size={30} className="text-blue-600" />,
      color: "bg-blue-100",
    },
    {
      title: "Invoices",
      value: "128",
      icon: <Receipt size={30} className="text-orange-600" />,
      color: "bg-orange-100",
    },
    {
      title: "Revenue",
      value: "₹12.5 Cr",
      icon: <IndianRupee size={30} className="text-red-600" />,
      color: "bg-red-100",
    },
  ];

  return (
    <div>
      <h1 className="text-5xl font-bold mb-8">Sales</h1>

      <div className="grid grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.title} className="bg-white rounded-2xl shadow p-6 flex items-center gap-4">
            <div className={`${card.color} p-3 rounded-xl`}>
              {card.icon}
            </div>

            <div>
              <p className="text-gray-500">{card.title}</p>
              <h3 className="text-2xl font-bold">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sales;