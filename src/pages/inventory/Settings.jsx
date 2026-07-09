import InventoryNavbar from "../../components/inventory/navigation/InventoryNavbar";
import SettingsCards from "../../components/inventory/settings/SettingsCards";

export default function Settings() {
  return (
    <div className="space-y-6">

      <InventoryNavbar />

      <div>

        <h1 className="text-3xl font-bold">
          Inventory Settings
        </h1>

        <p className="text-gray-500">
          Configure inventory master data and preferences.
        </p>

      </div>

      <SettingsCards />

    </div>
  );
}