import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromOrder,
  updateQuantity,
  clearOrder,
  submitOrder,
  setDeliveryCharge,
  toggleServiceCharge,
  markItemsAsPrinted,
} from "../../../store/slices/orderSlice";
import Button from "../../common/Button/Button";
import { usePrint } from "../../../hooks/usePrint";
import styles from "./OrderSummary.module.css";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const { currentOrder } = useSelector((state) => state.order);
  const { printKitchenOrder, printBill } = usePrint();

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      dispatch(removeFromOrder(itemId));
    } else {
      dispatch(updateQuantity({ itemId, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeFromOrder(itemId));
  };

  const handleClearOrder = () => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      dispatch(clearOrder());
    }
  };

  const handleSubmitOrder = async () => {
    try {
      const result = await dispatch(submitOrder()).unwrap();
      alert("Order submitted successfully!");
    } catch (error) {
      console.error("Failed to submit order:", error);
      alert(`Failed to submit order: ${error.message || "Unknown error"}`);
    }
  };

  const handleDeliveryChargeChange = (e) => {
    const newCharge = parseFloat(e.target.value) || 0;
    dispatch(setDeliveryCharge(newCharge));
  };

  const handleServiceChargeToggle = () => {
    dispatch(toggleServiceCharge());
  };

  const handleKitchenPrint = async () => {
    if (currentOrder.items.length === 0) return;

    try {
      // Print only unprinted items
      await printKitchenOrder(currentOrder, true);

      // Mark items as printed
      dispatch(markItemsAsPrinted());

      alert("Kitchen order printed successfully!");
    } catch (error) {
      console.error("Failed to print kitchen order:", error);
      alert("Failed to print kitchen order. Please try again.");
    }
  };

  // Generate unique keys for each item to avoid React key warnings
  const getItemKey = (item) => {
    return `${item.menuItem}-${item.quantity}-${
      item.printed ? "printed" : "not-printed"
    }`;
  };

  if (!currentOrder || currentOrder.items.length === 0) {
    return (
      <div className={styles.orderSummary}>
        <h2 className={styles.title}>Order Summary</h2>
        <div className={styles.emptyState}>
          <span className="material-icons">shopping_cart</span>
          <p>Your order is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.orderSummary}>
      <div className={styles.header}>
        <h2 className={styles.title}>Order Summary</h2>
        <Button variant="danger" size="small" onClick={handleClearOrder}>
          Cancel Order
        </Button>
      </div>

      <div className={styles.itemsList}>
        {currentOrder.items.map((item) => (
          <div key={getItemKey(item)} className={styles.orderItem}>
            <div className={styles.itemDetails}>
              <h4 className={styles.itemName}>{item.name}</h4>
              <p className={styles.itemPrice}>Rs. {item.price.toFixed(2)}</p>
              {!item.printed && (
                <span className={styles.unprintedBadge}>New</span>
              )}
            </div>

            <div className={styles.quantityControls}>
              <button
                className={styles.quantityButton}
                onClick={() =>
                  handleQuantityChange(item.menuItem, item.quantity - 1)
                }
              >
                -
              </button>

              <span className={styles.quantity}>{item.quantity}</span>

              <button
                className={styles.quantityButton}
                onClick={() =>
                  handleQuantityChange(item.menuItem, item.quantity + 1)
                }
              >
                +
              </button>
            </div>

            <div className={styles.itemTotal}>
              Rs. {(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              className={styles.removeButton}
              onClick={() => handleRemoveItem(item.menuItem)}
            >
              <span className="material-icons">close</span>
            </button>
          </div>
        ))}
      </div>

      <div className={styles.totals}>
        <div className={styles.totalRow}>
          <span>Subtotal</span>
          <span>Rs. {currentOrder.subtotal?.toFixed(2) || "0.00"}</span>
        </div>

        {currentOrder.orderType === "dine-in" && (
          <div className={styles.serviceChargeRow}>
            <span>
              Service Charge (10%)
              <button
                className={`${styles.toggleButton} ${
                  currentOrder.serviceCharge > 0 ? styles.active : ""
                }`}
                onClick={handleServiceChargeToggle}
              >
                {currentOrder.serviceCharge > 0 ? "ON" : "OFF"}
              </button>
            </span>
            <span>Rs. {currentOrder.serviceCharge?.toFixed(2) || "0.00"}</span>
          </div>
        )}

        {currentOrder.orderType === "delivery" && (
          <div className={styles.totalRow}>
            <span>
              Delivery Charge
              <input
                type="number"
                min="0"
                step="0.01"
                value={currentOrder.deliveryCharge || 0}
                onChange={handleDeliveryChargeChange}
                className={styles.deliveryChargeInput}
              />
            </span>
            <span>Rs. {currentOrder.deliveryCharge?.toFixed(2) || "0.00"}</span>
          </div>
        )}

        <div className={styles.grandTotal}>
          <span>Total</span>
          <span>Rs. {currentOrder.total?.toFixed(2) || "0.00"}</span>
        </div>
      </div>

      <div className={styles.actions}>
        {currentOrder.orderType === "dine-in" && (
          <Button
            variant="secondary"
            size="medium"
            onClick={handleKitchenPrint}
            className={styles.kitchenPrintButton}
            disabled={!currentOrder.items.some((item) => !item.printed)}
          >
            Print Kitchen Order (Edited Parts)
          </Button>
        )}

        <Button
          variant="success"
          size="large"
          className={styles.submitButton}
          onClick={handleSubmitOrder}
        >
          {currentOrder.orderType === "dine-in"
            ? "Submit & Print Bill"
            : "Submit Order"}
        </Button>
      </div>
    </div>
  );
};

export default OrderSummary;
