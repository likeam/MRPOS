// This service would interface with your actual printer
// For now, we'll just log to console

export const printKitchenOrder = async (order, isUpdate = false) => {
  try {
    // Filter items that haven't been printed yet (for updates)
    const itemsToPrint = isUpdate
      ? order.items.filter((item) => !item.printed)
      : order.items;

    if (itemsToPrint.length === 0) return;

    // Format the kitchen order printout
    const printData = {
      orderId: order._id,
      orderType: order.orderType,
      table: order.table,
      items: itemsToPrint,
      timestamp: new Date(),
      isUpdate,
    };

    // In a real implementation, this would send to a printer
    console.log("KITCHEN ORDER:", JSON.stringify(printData, null, 2));

    // Mark items as printed
    if (isUpdate) {
      for (const item of itemsToPrint) {
        item.printed = true;
      }
      await order.save();
    }
  } catch (error) {
    console.error("Printing error:", error);
  }
};

export const printBill = async (order) => {
  try {
    // Format the bill for printing
    const billData = {
      orderId: order._id,
      orderType: order.orderType,
      createdAt: order.createdAt,
      items: order.items,
      subtotal: order.subtotal,
      serviceCharge: order.serviceCharge,
      deliveryCharge: order.deliveryCharge,
      total: order.total,
      customer: order.customer,
      table: order.table,
    };

    // In a real implementation, this would send to a printer
    console.log("BILL:", JSON.stringify(billData, null, 2));

    return billData;
  } catch (error) {
    console.error("Bill printing error:", error);
    throw error;
  }
};
