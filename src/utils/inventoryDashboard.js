export function calculateInventoryStats(
  items,
  warehouses,
  transactions
) {

  const inventoryValue = items.reduce(
    (sum, item) => sum + item.stock * item.price,
    0
  );

  const totalItems = items.length;

  const lowStock = items.filter(
    item => item.stock <= item.reorderLevel
  ).length;

  const outOfStock = items.filter(
    item => item.stock === 0
  ).length;

  const incomingMaterials = transactions.filter(
    transaction =>
      transaction.transaction === "Stock In"
  ).length;

  const outgoingMaterials = transactions.filter(
    transaction =>
      transaction.transaction === "Stock Out"
  ).length;

  const todaysGRN = transactions.filter(
    transaction =>
      transaction.transaction === "GRN"
  ).length;

  const pendingPO = transactions.filter(
    transaction =>
      transaction.status === "Pending"
  ).length;

  const reservedStock = items.filter(
    item => item.status === "Reserved"
  ).length;

  const damagedStock = items.filter(
    item => item.status === "Damaged"
  ).length;

  const slowMoving = items.filter(
    item => item.stock <= item.reorderLevel * 2
  ).length;

  const fastMoving = items.filter(
    item => item.stock > item.reorderLevel * 5
  ).length;

  return {

    inventoryValue,

    totalItems,

    lowStock,

    outOfStock,

    incomingMaterials,

    outgoingMaterials,

    todaysGRN,

    pendingPO,

    reservedStock,

    damagedStock,

    slowMoving,

    fastMoving,

    totalWarehouses: warehouses.length,

  };

}