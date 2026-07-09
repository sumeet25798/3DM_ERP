import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import KPICards from "../components/inventory/dashboard/KPICards.jsx";
import WarehouseOverview from "../components/inventory/dashboard/WarehouseOverview.jsx";
import InventoryValueTrend from "../components/inventory/dashboard/InventoryValueTrend.jsx";
import LowStockTable from "../components/inventory/dashboard/LowStockTable.jsx";
import TodaysTransactions from "../components/inventory/dashboard/TodaysTransactions.jsx";
import WarehouseTable from "../components/inventory/warehouse/WarehouseTable.jsx";
import ItemMasterModal from "../components/inventory/itemMaster/ItemMasterModal.jsx";
import StockTransactionModal from "../components/inventory/stock/StockTransactionModal.jsx";
import StockMovement from "../components/inventory/dashboard/StockMovement.jsx";
import WarehouseWiseStock from "../components/inventory/dashboard/WarehouseWiseStock";
import CategoryWiseStock from "../components/inventory/dashboard/CategoryWiseStock";
import MonthlyConsumption from "../components/inventory/dashboard/MonthlyConsumption";
import TopPurchasedItems from "../components/inventory/dashboard/TopPurchasedItems";
import TopIssuedItems from "../components/inventory/dashboard/TopIssuedItems";
import InventoryAging from "../components/inventory/dashboard/InventoryAging";
import DeadStock from "../components/inventory/dashboard/DeadStock";
import ABCAnalysis from "../components/inventory/dashboard/ABCAnalysis";
import InventoryNavbar from "../components/inventory/navigation/InventoryNavbar";

import itemsData from "../data/inventory/items";
import warehouseData from "../data/inventory/warehouses";
import transactionData from "../data/inventory/transactions"; 

export default function Inventory() {
  // const [openItemModal, setOpenItemModal] = useState(false);
  // const [openWarehouseModal, setOpenWarehouseModal] = useState(false);
  const [openTransactionModal, setOpenTransactionModal] = useState(false);

const [items, setItems] = useState(() => {
  const saved = localStorage.getItem("inventoryItems");

  return saved
    ? JSON.parse(saved)
    : itemsData;
});

const [transactions, setTransactions] = useState(() => {
  const saved = localStorage.getItem("inventoryTransactions");

  return saved
    ? JSON.parse(saved)
    : transactionData;
});

const [warehouseList, setWarehouseList] = useState(() => {
  const saved = localStorage.getItem("inventoryWarehouses");

  return saved
    ? JSON.parse(saved)
    : warehouseData;
});
const navigate = useNavigate();

useEffect(() => {
  localStorage.setItem(
    "inventoryItems",
    JSON.stringify(items)
  );
}, [items]);

useEffect(() => {
  localStorage.setItem(
    "inventoryTransactions",
    JSON.stringify(transactions)
  );
}, [transactions]);

useEffect(() => {
  localStorage.setItem(
    "inventoryWarehouses",
    JSON.stringify(warehouseList)
  );
}, [warehouseList]);

  return (
    <>
      <div className="space-y-8 pb-10">

        {/* Header */}

        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">

          <div>

            <h1 className="text-4xl font-bold">
              Inventory Dashboard
            </h1>

            <p className="text-gray-500 mt-1">
              Manage inventory, warehouses and stock transactions.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => navigate("/inventory/add-item")}
              className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              + Add Item
            </button>

            <button
             onClick={() => navigate("/inventory/add-warehouse")} 
              className="bg-white border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold transition"
            >
              + Add Warehouse
            </button>

            <button
              onClick={() => setOpenTransactionModal(true)}
              className="bg-gray-900 hover:bg-black text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              + New Transaction
            </button>

          </div>

        </div>

<InventoryNavbar />
{/* KPI Cards */}

<KPICards
  items={items}
  warehouses={warehouseList}
  transactions={transactions}
/>

{/* Inventory Analytics */}

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

  <InventoryValueTrend
  items={items}
/>

  <StockMovement
  transactions={transactions}
/>

</div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

   <WarehouseWiseStock
  warehouses={warehouseList}
/>

    <CategoryWiseStock
  items={items}
/>

</div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

    <MonthlyConsumption />

    <ABCAnalysis />

</div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

    <TopPurchasedItems />

    <TopIssuedItems />

</div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

    <InventoryAging />

    <DeadStock />

</div>

{/* Warehouse Overview */}

<WarehouseOverview
    warehouses={warehouseList}
/>

        {/* Low Stock & Transactions */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <LowStockTable
            items={items}
          />

          <TodaysTransactions
            transactions={transactions}
          />

        </div>

        {/* Warehouse List */}

        <WarehouseTable
          warehouses={warehouseList}
        />

      </div>

      {/* Modals */}

      {/* {openItemModal && (
        <ItemMasterModal
          open={openItemModal}
          onClose={() => setOpenItemModal(false)}
          items={items}
          setItems={setItems}
        />
      )} */}

      {/* {openWarehouseModal && (
        <WarehouseModal
          open={openWarehouseModal}
          onClose={() => setOpenWarehouseModal(false)}
          warehouseList={warehouseList}
          setWarehouseList={setWarehouseList}
        />
      )} */}

      {openTransactionModal && (
        <StockTransactionModal
          open={openTransactionModal}
          onClose={() => setOpenTransactionModal(false)}
          transactions={transactions}
          setTransactions={setTransactions}
        />
      )}

    </>
  );
}