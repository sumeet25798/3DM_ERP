import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { supplierQuality } from "../../../data/qualityData";

export default function SupplierQualityRating() {

  return (

    <div className="bg-white rounded-2xl shadow border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">

          Supplier Quality Rating

        </h2>

        <p className="text-gray-500 text-sm">

          Supplier performance

        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart data={supplierQuality}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="supplier"/>

          <YAxis/>

          <Tooltip/>

          <Bar
            dataKey="rating"
            fill="#991B1B"
            radius={[6,6,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}