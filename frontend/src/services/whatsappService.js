import { formatCurrency, formatDate } from "../utils/helpers";

// WhatsApp service for sending messages and bills via WhatsApp
class WhatsAppService {
  constructor() {
    this.baseUrl = "https://api.whatsapp.com/send";
    this.isAvailable = this.checkAvailability();
  }

  // Check if WhatsApp is available (for browser-based implementation)
  checkAvailability() {
    return (
      typeof window !== "undefined" &&
      navigator.userAgent.match(/(iPhone|iPod|iPad|Android|BlackBerry)/)
    );
  }

  // Format phone number for WhatsApp (remove non-numeric characters, add country code if missing)
  formatPhoneNumber(phone) {
    if (!phone) return null;

    // Remove all non-numeric characters
    let formatted = phone.replace(/\D/g, "");

    // If number doesn't start with country code, assume it's a US number
    if (!formatted.startsWith("1") && formatted.length === 10) {
      formatted = "1" + formatted;
    }

    return formatted;
  }

  // Generate a formatted bill message from an order
  generateBillMessage(order) {
    let message = `*Bill for Order #${order._id || order.orderId}*\n\n`;

    // Add order details
    message += `*Date:* ${formatDate(order.createdAt || new Date())}\n`;
    message += `*Order Type:* ${this.formatOrderType(order.orderType)}\n\n`;

    // Add customer info for delivery orders
    if (order.orderType === "delivery" && order.customer) {
      message += `*Customer:* ${order.customer.name}\n`;
      message += `*Phone:* ${order.customer.phone}\n`;
      if (order.customer.address) {
        message += `*Address:* ${order.customer.address}\n`;
      }
      message += "\n";
    }

    // Add table info for dine-in orders
    if (order.orderType === "dine-in" && order.table) {
      message += `*Table:* ${order.table.tableNumber || order.table}\n\n`;
    }

    // Add items
    message += "*Items:*\n";
    message += "----------------------------------------\n";

    order.items.forEach((item) => {
      const itemTotal = item.price * item.quantity;
      message += `${item.quantity}x ${item.name} - ${formatCurrency(
        itemTotal
      )}\n`;

      if (item.notes) {
        message += `  Notes: ${item.notes}\n`;
      }
    });

    message += "----------------------------------------\n";

    // Add totals
    message += `Subtotal: ${formatCurrency(order.subtotal)}\n`;

    if (order.serviceCharge && order.serviceCharge > 0) {
      message += `Service Charge: ${formatCurrency(order.serviceCharge)}\n`;
    }

    if (order.deliveryCharge && order.deliveryCharge > 0) {
      message += `Delivery Charge: ${formatCurrency(order.deliveryCharge)}\n`;
    }

    message += `*Total: ${formatCurrency(order.total)}*\n\n`;

    // Add thank you message
    message += "Thank you for your order! 🍕\n";
    message += "We appreciate your business!";

    return encodeURIComponent(message);
  }

  // Format order type for display
  formatOrderType(orderType) {
    switch (orderType) {
      case "dine-in":
        return "Dine In";
      case "takeaway":
        return "Takeaway";
      case "delivery":
        return "Delivery";
      default:
        return orderType;
    }
  }

  // Send a message to a phone number via WhatsApp
  sendMessage(phone, message) {
    if (!this.isAvailable) {
      console.error("WhatsApp is not available on this device");
      return { success: false, error: "WhatsApp not available" };
    }

    const formattedPhone = this.formatPhoneNumber(phone);
    if (!formattedPhone) {
      console.error("Invalid phone number");
      return { success: false, error: "Invalid phone number" };
    }

    try {
      const encodedMessage = encodeURIComponent(message);
      const url = `${this.baseUrl}?phone=${formattedPhone}&text=${encodedMessage}`;

      // Open WhatsApp in a new tab
      window.open(url, "_blank");

      return { success: true };
    } catch (error) {
      console.error("Error sending WhatsApp message:", error);
      return { success: false, error: error.message };
    }
  }

  // Send a bill to a customer via WhatsApp
  sendBill(order) {
    if (!order) {
      console.error("Order is required to send bill");
      return { success: false, error: "Order is required" };
    }

    let phone = "";

    // Get phone number from order based on order type
    if (
      order.orderType === "delivery" &&
      order.customer &&
      order.customer.phone
    ) {
      phone = order.customer.phone;
    } else if (
      order.orderType === "takeaway" &&
      order.customer &&
      order.customer.phone
    ) {
      phone = order.customer.phone;
    } else {
      console.error("No phone number available for this order");
      return { success: false, error: "No phone number available" };
    }

    // Generate bill message
    const billMessage = this.generateBillMessage(order);

    // Send message
    return this.sendMessage(phone, decodeURIComponent(billMessage));
  }

  // Send order confirmation (for all order types)
  sendOrderConfirmation(order) {
    if (!order) {
      console.error("Order is required to send confirmation");
      return { success: false, error: "Order is required" };
    }

    let phone = "";
    let message = `*Order Confirmation #${order._id || order.orderId}*\n\n`;

    // Add order details
    message += `Thank you for your order!\n`;
    message += `Order Type: ${this.formatOrderType(order.orderType)}\n`;
    message += `Status: ${order.status || "Received"}\n\n`;

    // Add estimated time for delivery/takeaway
    if (order.orderType !== "dine-in") {
      message += `Estimated ready time: 30-45 minutes\n\n`;
    }

    // Get phone number and add customer-specific info
    if (order.orderType === "delivery" && order.customer) {
      phone = order.customer.phone;
      message += `We'll deliver to: ${order.customer.address}\n`;
      if (order.customer.instructions) {
        message += `Delivery instructions: ${order.customer.instructions}\n`;
      }
    } else if (order.orderType === "takeaway" && order.customer) {
      phone = order.customer.phone;
      message += `Please come to the restaurant to pick up your order.\n`;
    } else if (order.orderType === "dine-in" && order.table) {
      // For dine-in, we might not have a customer phone number
      message += `Table: ${order.table.tableNumber || order.table}\n`;
      message += `Your food will be served shortly.\n`;

      // If we have a phone number for dine-in (uncommon but possible)
      if (order.customer && order.customer.phone) {
        phone = order.customer.phone;
      }
    }

    message += "\nWe appreciate your business!";

    // If we have a phone number, send the message
    if (phone) {
      return this.sendMessage(phone, message);
    } else {
      console.warn("No phone number available for order confirmation");
      return { success: false, error: "No phone number available" };
    }
  }

  // Send kitchen notification (for internal use)
  sendKitchenNotification(order) {
    if (!order) {
      console.error("Order is required for kitchen notification");
      return { success: false, error: "Order is required" };
    }

    // This would typically be sent to a kitchen manager's WhatsApp
    const kitchenPhone = process.env.REACT_APP_KITCHEN_PHONE;

    if (!kitchenPhone) {
      console.error("Kitchen phone number not configured");
      return { success: false, error: "Kitchen phone not configured" };
    }

    let message = `*New Order #${order._id || order.orderId}*\n\n`;
    message += `Order Type: ${this.formatOrderType(order.orderType)}\n`;
    message += `Time: ${new Date().toLocaleTimeString()}\n\n`;

    if (order.orderType === "dine-in" && order.table) {
      message += `Table: ${order.table.tableNumber || order.table}\n`;
    } else if (order.orderType === "delivery" && order.customer) {
      message += `Customer: ${order.customer.name}\n`;
      message += `Address: ${order.customer.address}\n`;
    }

    message += "\n*Items:*\n";
    order.items.forEach((item) => {
      message += `${item.quantity}x ${item.name}`;
      if (item.notes) {
        message += ` (${item.notes})`;
      }
      message += "\n";
    });

    return this.sendMessage(kitchenPhone, message);
  }
}

// Create and export a singleton instance
export const whatsappService = new WhatsAppService();

// Export individual functions for convenience
export const sendWhatsAppMessage = (phone, message) =>
  whatsappService.sendMessage(phone, message);
export const sendWhatsAppBill = (order) => whatsappService.sendBill(order);
export const sendOrderConfirmation = (order) =>
  whatsappService.sendOrderConfirmation(order);
export const sendKitchenNotification = (order) =>
  whatsappService.sendKitchenNotification(order);
export const sendBillViaWhatsApp = (order) => whatsappService.sendBill(order);

export default whatsappService;
