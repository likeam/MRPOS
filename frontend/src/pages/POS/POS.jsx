import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import OrderPanel from "../../components/pos/OrderPanel/OrderPanel";
import { clearOrder } from "../../store/slices/orderSlice";
import { fetchTables } from "../../store/slices/tableSlice";
import { fetchMenuItems, fetchCategories } from "../../store/slices/menuSlice";
import styles from "./POS.module.css";

const POS = () => {
  const dispatch = useDispatch();
  const { currentOrder } = useSelector((state) => state.order);

  useEffect(() => {
    // Initialize data when POS component mounts
    dispatch(fetchTables());
    dispatch(fetchMenuItems());
    dispatch(fetchCategories());

    // Clear any existing order when component mounts
    dispatch(clearOrder());
  }, [dispatch]);

  return (
    <div className={styles.pos}>
      <div className={styles.header}>
        <h1>Point of Sale</h1>
        {currentOrder && (
          <div className={styles.orderInfo}>
            <span className={styles.orderType}>{currentOrder.orderType}</span>
            {currentOrder.table && (
              <span className={styles.tableInfo}>
                Table {currentOrder.table.tableNumber}
              </span>
            )}
            {currentOrder.customer && (
              <span className={styles.customerInfo}>
                {currentOrder.customer.name}
              </span>
            )}
          </div>
        )}
      </div>

      <div className={styles.content}>
        <OrderPanel />
      </div>
    </div>
  );
};

export default POS;
