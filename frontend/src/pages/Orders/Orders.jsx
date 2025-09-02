import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders, updateOrderStatus } from "../../store/slices/orderSlice";
import { formatCurrency, formatDate } from "../../utils/helpers";
import Loader from "../../components/common/Loader/Loader";
import Button from "../../components/common/Button/Button";
import styles from "./Orders.module.css";

const Orders = () => {
  const dispatch = useDispatch();
  const { orderHistory, loading } = useSelector((state) => state.order);
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const filteredOrders = orderHistory.filter((order) => {
    if (filter === "all") return true;
    return order.status === filter;
  });

  const handleStatusChange = (orderId, newStatus) => {
    dispatch(updateOrderStatus({ id: orderId, status: newStatus }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "#ff9800";
      case "confirmed":
        return "#2196f3";
      case "preparing":
        return "#9c27b0";
      case "ready":
        return "#4caf50";
      case "completed":
        return "#607d8b";
      case "cancelled":
        return "#f44336";
      default:
        return "#9e9e9e";
    }
  };

  if (loading) {
    return (
      <div className={styles.orders}>
        <div className={styles.loadingContainer}>
          <Loader size="large" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.orders}>
      <div className={styles.header}>
        <h1>Order Management</h1>
        <div className={styles.filters}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="all">All Orders</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className={styles.ordersList}>
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div key={order._id} className={styles.orderCard}>
              <div className={styles.orderHeader}>
                <div className={styles.orderInfo}>
                  <h3>Order #{order._id.slice(-6).toUpperCase()}</h3>
                  <span className={styles.orderDate}>
                    {formatDate(order.createdAt)}
                  </span>
                </div>
                <div className={styles.orderMeta}>
                  <span
                    className={styles.orderType}
                    data-type={order.orderType}
                  >
                    {order.orderType}
                  </span>
                  <span
                    className={styles.statusBadge}
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className={styles.orderDetails}>
                <div className={styles.customerInfo}>
                  {order.orderType === "dine-in" && order.table && (
                    <p>Table: {order.table.tableNumber}</p>
                  )}
                  {order.orderType === "delivery" && order.customer && (
                    <>
                      <p>Customer: {order.customer.name}</p>
                      <p>Phone: {order.customer.phone}</p>
                    </>
                  )}
                  {order.orderType === "takeaway" && order.customer && (
                    <p>Customer: {order.customer.name}</p>
                  )}
                </div>

                <div className={styles.itemsList}>
                  <h4>Items:</h4>
                  {order.items.map((item) => (
                    <div key={item.menuItem} className={styles.orderItem}>
                      <span className={styles.itemQuantity}>
                        {item.quantity}x
                      </span>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemPrice}>
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={styles.orderTotal}>
                  <div className={styles.totalRow}>
                    <span>Subtotal:</span>
                    <span>{formatCurrency(order.subtotal)}</span>
                  </div>
                  {order.serviceCharge > 0 && (
                    <div className={styles.totalRow}>
                      <span>Service Charge:</span>
                      <span>{formatCurrency(order.serviceCharge)}</span>
                    </div>
                  )}
                  {order.deliveryCharge > 0 && (
                    <div className={styles.totalRow}>
                      <span>Delivery Charge:</span>
                      <span>{formatCurrency(order.deliveryCharge)}</span>
                    </div>
                  )}
                  <div className={styles.grandTotal}>
                    <span>Total:</span>
                    <span>{formatCurrency(order.total)}</span>
                  </div>
                </div>
              </div>

              <div className={styles.orderActions}>
                {order.status === "pending" && (
                  <>
                    <Button
                      size="small"
                      onClick={() => handleStatusChange(order._id, "confirmed")}
                    >
                      Confirm
                    </Button>
                    <Button
                      size="small"
                      variant="danger"
                      onClick={() => handleStatusChange(order._id, "cancelled")}
                    >
                      Cancel
                    </Button>
                  </>
                )}
                {order.status === "confirmed" && (
                  <Button
                    size="small"
                    onClick={() => handleStatusChange(order._id, "preparing")}
                  >
                    Start Preparing
                  </Button>
                )}
                {order.status === "preparing" && (
                  <Button
                    size="small"
                    onClick={() => handleStatusChange(order._id, "ready")}
                  >
                    Mark as Ready
                  </Button>
                )}
                {order.status === "ready" && (
                  <Button
                    size="small"
                    onClick={() => handleStatusChange(order._id, "completed")}
                  >
                    Complete Order
                  </Button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className={styles.noOrders}>
            <h3>No orders found</h3>
            <p>There are no orders matching your selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
