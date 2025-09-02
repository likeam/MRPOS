// src/helpers/billPrintHelper.js
/**
 * Generate a simple HTML bill and a text summary for WhatsApp.
 * Extend the layout and styling as desired.
 */
export const generateBillHTML = (order = {}) => {
  const lines = [];
  lines.push(`<div style="font-family:sans-serif;max-width:400px;">`);
  lines.push(`<h2>Restaurant Bill</h2>`);
  lines.push(`<p>Order: ${order._id || ""} — ${order.type || ""}</p>`);
  if (order.tableId) lines.push(`<p>Table: ${order.tableId}</p>`);
  if (order.customer?.name)
    lines.push(`<p>Customer: ${order.customer.name}</p>`);
  lines.push(`<hr/>`);
  lines.push(`<table style="width:100%;">`);
  order.items?.forEach((it) => {
    lines.push(
      `<tr><td>${it.name} ${
        it.modifiers?.length
          ? "(" + it.modifiers.map((m) => m.name).join(",") + ")"
          : ""
      }</td><td style="text-align:right">${it.qty} x ${it.unitPrice.toFixed(
        2
      )}</td></tr>`
    );
  });
  lines.push(`</table>`);
  lines.push(`<hr/>`);
  lines.push(`<p>Subtotal: ${Number(order.subtotal || 0).toFixed(2)}</p>`);
  if (order.serviceCharge)
    lines.push(`<p>Service: ${Number(order.serviceCharge).toFixed(2)}</p>`);
  if (order.deliveryCharge)
    lines.push(`<p>Delivery: ${Number(order.deliveryCharge).toFixed(2)}</p>`);
  if (order.tax) lines.push(`<p>Tax: ${Number(order.tax).toFixed(2)}</p>`);
  lines.push(`<h3>Total: ${Number(order.total || 0).toFixed(2)}</h3>`);
  lines.push(`</div>`);
  return lines.join("");
};

export const generateBillText = (order = {}) => {
  let text = `Bill — Order ${order._id || ""}\n`;
  order.items?.forEach((it) => {
    text += `${it.name} ${
      it.modifiers?.length
        ? "[" + it.modifiers.map((m) => m.name).join(",") + "]"
        : ""
    } - ${it.qty} x ${it.unitPrice.toFixed(2)}\n`;
  });
  text += `Subtotal: ${Number(order.subtotal || 0).toFixed(2)}\n`;
  if (order.serviceCharge)
    text += `Service: ${Number(order.serviceCharge).toFixed(2)}\n`;
  if (order.deliveryCharge)
    text += `Delivery: ${Number(order.deliveryCharge).toFixed(2)}\n`;
  if (order.tax) text += `Tax: ${Number(order.tax).toFixed(2)}\n`;
  text += `Total: ${Number(order.total || 0).toFixed(2)}\n`;
  if (order.customer?.phone) text += `Phone: ${order.customer.phone}\n`;
  return text;
};

/**
 * Build WhatsApp link (wa.me) with encoded message
 */
export const buildWhatsAppLink = (phone, text) => {
  // phone should be E.164 or local without plus; wa.me expects country code + no plus
  if (!phone) return null;
  const encoded = encodeURIComponent(text);
  const cleaned = phone.replace(/\D/g, "");
  return `https://wa.me/${cleaned}?text=${encoded}`;
};
