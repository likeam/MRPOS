// services/printerService.js

// This service would interface with your actual printer
// For now, we'll just log to console and return mock data

export const printService = {
  printKitchenOrder: async (order, isUpdate = false) => {
    try {
      // For updates, only print items that haven't been printed yet
      const itemsToPrint = isUpdate
        ? order.items.filter((item) => !item.printed)
        : order.items;

      if (itemsToPrint.length === 0) return;

      // Format the kitchen order printout
      const printData = {
        orderId: order._id || `TEMP-${Date.now()}`,
        orderType: order.orderType,
        table: order.table,
        items: itemsToPrint,
        timestamp: new Date(),
        isUpdate,
      };

      // In a real implementation, this would send to a kitchen printer
      console.log("KITCHEN ORDER PRINTED:", JSON.stringify(printData, null, 2));

      return { success: true };
    } catch (error) {
      console.error("Printing error:", error);
      throw error;
    }
  },

  printBill: async (order) => {
    try {
      // Format the bill for printing
      const billData = {
        orderId: order._id || `TEMP-${Date.now()}`,
        orderType: order.orderType,
        createdAt: order.createdAt || new Date(),
        items: order.items,
        subtotal: order.subtotal,
        serviceCharge: order.serviceCharge,
        deliveryCharge: order.deliveryCharge,
        total: order.total,
        customer: order.customer,
        table: order.table,
      };

      // In a real implementation, this would send to a USB bill printer
      console.log(
        "BILL PRINTED TO USB PRINTER:",
        JSON.stringify(billData, null, 2)
      );

      // Simulate USB printing
      if (window.usbPrinter) {
        // This would be actual USB printer code
        window.usbPrinter.printBill(billData);
      }

      return billData;
    } catch (error) {
      console.error("Bill printing error:", error);
      throw error;
    }
  },
};

export const printKitchenOrder = printService.printKitchenOrder;
export const printBill = printService.printBill;
