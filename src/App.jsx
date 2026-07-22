import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import AddItem from "./pages/inventory/AddItem";
import AddWarehouse from "./pages/inventory/AddWarehouse";
import StockIn from "./pages/inventory/StockIn";
import AddStockIn from "./pages/inventory/AddStockIn";
import StockOut from "./pages/inventory/StockOut";
import AddStockOut from "./pages/inventory/AddStockOut";
import StockTransfer from "./pages/inventory/StockTransfer";
import AddStockTransfer from "./pages/inventory/AddStockTransfer";
import StockAdjustment from "./pages/inventory/StockAdjustment";
import AddStockAdjustment from "./pages/inventory/AddStockAdjustment";
import StockReservation from "./pages/inventory/StockReservation";
import AddStockReservation from "./pages/inventory/AddStockReservation";
import ItemMaster from "./pages/inventory/ItemMaster";
import Warehouse from "./pages/inventory/Warehouse";
import GRN from "./pages/inventory/GRN";
import AddGRN from "./pages/inventory/AddGRN";
import MaterialRequest from "./pages/inventory/MaterialRequest";
import AddMaterialRequest from "./pages/inventory/AddMaterialRequest";
import MaterialIssue from "./pages/inventory/MaterialIssue";
import AddMaterialIssue from "./pages/inventory/AddMaterialIssue";
import MaterialReturn from "./pages/inventory/MaterialReturn";
import AddMaterialReturn from "./pages/inventory/AddMaterialReturn";
import InventoryCount from "./pages/inventory/InventoryCount";
import AddInventoryCount from "./pages/inventory/AddInventoryCount";
import Reports from "./pages/inventory/Reports";
import Settings from "./pages/inventory/Settings";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CRM from "./pages/CRM";
// import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Manufacturing from "./pages/Manufacturing";
import Projects from "./pages/Projects";
import Finance from "./pages/Finance";
import HR from "./pages/HR";
import BOM from "./pages/BOM";
import ProductionPlanning from "./pages/ProductionPlanning";
import Quality from "./pages/Quality";
import Accounts from "./pages/Accounts";
import FloatingAIButton from "./components/ai/FloatingAIButton";
import AICopilot from "./pages/AICopilot";


import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

function Layout() {
  const [showCopilot, setShowCopilot] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar />

      <div className="flex-1 ml-72">

        <Header />

        <main className="p-6 bg-slate-100 h-[calc(100vh-80px)] overflow-y-auto">

          {showCopilot ? (

        <AICopilot
            onBack={() => setShowCopilot(false)}
        />

    ) : (

          <Routes>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/crm" element={<CRM />} />
            {/* <Route path="/sales" element={<Sales />} /> */}
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/hr" element={<HR />} />
            <Route path="/bom" element={<BOM />} />
            <Route path="/production-planning" element={<ProductionPlanning />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/accounts" element={<Accounts />} />
           


{/* inventory */}

<Route path="/inventory/add-item" element={<AddItem />} />
            <Route
  path="/inventory/add-warehouse"
  element={<AddWarehouse />}
/>

<Route
    path="/inventory/stock-in"
    element={<StockIn />}
/>

<Route
    path="/inventory/stock-in/add"
    element={<AddStockIn />}
/>

<Route
  path="/inventory/stock-out"
  element={<StockOut />}
/>

<Route
  path="/inventory/stock-out/add"
  element={<AddStockOut />}
/>

<Route
  path="/inventory/stock-transfer"
  element={<StockTransfer />}
/>

<Route
  path="/inventory/stock-transfer/add"
  element={<AddStockTransfer />}
/>

<Route
  path="/inventory/item-master"
  element={<ItemMaster />}
/>

<Route
  path="/inventory/warehouse"
  element={<Warehouse />}
/>

<Route
  path="/inventory/stock-adjustment"
  element={<StockAdjustment />}
/>

<Route
  path="/inventory/stock-adjustment/add"
  element={<AddStockAdjustment />}
/>

<Route
  path="/inventory/stock-reservation"
  element={<StockReservation />}
/>

<Route
  path="/inventory/stock-reservation/add"
  element={<AddStockReservation />}
/>
<Route
  path="/inventory/grn"
  element={<GRN />}
/>

<Route
  path="/inventory/grn/add"
  element={<AddGRN />}
/>
<Route
  path="/inventory/material-request"
  element={<MaterialRequest />}
/>

<Route
  path="/inventory/material-request/add"
  element={<AddMaterialRequest />}
/>
<Route
  path="/inventory/material-issue"
  element={<MaterialIssue />}
/>

<Route
  path="/inventory/material-issue/add"
  element={<AddMaterialIssue />}
/>
<Route
  path="/inventory/material-return"
  element={<MaterialReturn />}
/>

<Route
  path="/inventory/material-return/add"
  element={<AddMaterialReturn />}
/>
<Route
  path="/inventory/inventory-count"
  element={<InventoryCount />}
/>

<Route
  path="/inventory/inventory-count/add"
  element={<AddInventoryCount />}
/>

<Route
  path="/inventory/reports"
  element={<Reports />}
/>

<Route
  path="/inventory/settings"
  element={<Settings />}
/>
          </Routes>

)}

        </main>
      </div>
<FloatingAIButton
  onClick={() => setShowCopilot(true)}
/>
    </div>
  );
}

export default function App() {

  return (



      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/*" element={<Layout />} />

      </Routes>



  );

}