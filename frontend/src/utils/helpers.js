// Calculate total with service charge and delivery charge

// Generate a random order ID
export const generateOrderId = () => {
  const timestamp = new Date().getTime().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `ORD-${timestamp}-${random}`;
};

// Format date for display
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Format currency for Pakistani Rupees
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Calculate total with service charge and delivery charge
export const calculateOrderTotal = (
  subtotal,
  orderType,
  deliveryCharge = 0,
  serviceChargeEnabled = true
) => {
  const serviceCharge =
    orderType === "dine-in" && serviceChargeEnabled ? subtotal * 0.1 : 0;
  return subtotal + serviceCharge + deliveryCharge;
};
