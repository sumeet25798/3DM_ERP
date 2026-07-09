export default function InventoryCard({
  title,
  value,
  icon: Icon,
  bg = "bg-blue-100",
  color = "text-blue-600",
  subtitle = "",
}) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm hover:shadow-md transition p-5">

      <div className="flex justify-between items-start">

        <div>

          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-3">
            {value}
          </h2>

          {subtitle && (
            <p className="text-xs text-gray-400 mt-2">
              {subtitle}
            </p>
          )}

        </div>

        <div
          className={`${bg} ${color} w-16 h-16 rounded-xl flex items-center justify-center`}
        >
          {Icon && <Icon size={30} />}
        </div>

      </div>

    </div>
  );
}