// src/helpers/kitchenPrintHelper.js
/**
 * Compare current order items with printedForKitchen array and return delta items
 * currentItems: [{ menuItemId, name, qty, modifiers, printedQty }]
 * printedForKitchen: [{ itemId, qty }]
 */
export const computeKitchenDelta = (
  currentItems = [],
  printedForKitchen = []
) => {
  const result = [];

  const printedMap = new Map();
  printedForKitchen.forEach((p) =>
    printedMap.set(String(p.itemId), p.qty || 0)
  );

  currentItems.forEach((item) => {
    const id = String(item.menuItemId ?? item._id ?? "");
    const printedQty = printedMap.get(id) || 0;
    const deltaQty = (item.qty || 0) - printedQty;
    // if delta > 0 we need to send new qty
    if (deltaQty > 0) {
      result.push({
        menuItemId: id,
        name: item.name,
        deltaQty,
        unitPrice: item.unitPrice,
        modifiers: item.modifiers || [],
        notes: item.notes || "",
      });
    }
  });

  return result;
};

/**
 * Update printedForKitchen structure after successful print.
 * Mutates or returns a new array? We'll return new array for explicitness.
 */
export const applyKitchenPrint = (
  printedForKitchen = [],
  printedDeltas = []
) => {
  const map = new Map();
  printedForKitchen.forEach((p) => map.set(String(p.itemId), p.qty || 0));
  printedDeltas.forEach((d) => {
    const prev = map.get(String(d.menuItemId)) || 0;
    map.set(String(d.menuItemId), prev + (d.deltaQty || 0));
  });
  return Array.from(map.entries()).map(([itemId, qty]) => ({ itemId, qty }));
};
