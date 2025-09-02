// This service would interface with WhatsApp API
// For now, we'll just log to console

export const sendWhatsAppMessage = async (phone, message) => {
  try {
    // In a real implementation, this would use the WhatsApp Business API
    // or a service like Twilio to send the message

    console.log(`WhatsApp message to ${phone}: ${message}`);

    return { success: true, message: "WhatsApp message sent successfully" };
  } catch (error) {
    console.error("WhatsApp sending error:", error);
    return { success: false, message: error.message };
  }
};

export const sendBillViaWhatsApp = async (order) => {
  try {
    // Format the bill message
    let message = `*Bill for Order #${order._id}*\n\n`;
    message += `Date: ${order.createdAt.toLocaleDateString()}\n`;
    message += `Time: ${order.createdAt.toLocaleTimeString()}\n\n`;

    message += "*Items:*\n";
    order.items.forEach((item) => {
      message += `${item.quantity}x ${item.menuItem.name} - $${(
        item.price * item.quantity
      ).toFixed(2)}\n`;
    });

    message += `\nSubtotal: $${order.subtotal.toFixed(2)}\n`;
    if (order.serviceCharge > 0) {
      message += `Service Charge: $${order.serviceCharge.toFixed(2)}\n`;
    }
    if (order.deliveryCharge > 0) {
      message += `Delivery Charge: $${order.deliveryCharge.toFixed(2)}\n`;
    }
    message += `*Total: $${order.total.toFixed(2)}*\n\n`;
    message += "Thank you for your order!";

    // Send the message
    if (order.orderType === "delivery" && order.customer.phone) {
      return await sendWhatsAppMessage(order.customer.phone, message);
    }

    return {
      success: false,
      message: "No phone number available for delivery",
    };
  } catch (error) {
    console.error("WhatsApp bill sending error:", error);
    return { success: false, message: error.message };
  }
};
