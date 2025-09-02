import React from "react";
import { useSelector } from "react-redux";
import styles from "./Header.module.css";

const Header = () => {
  const { currentOrder } = useSelector((state) => state.order);
  const currentTime = new Date().toLocaleTimeString();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <h1>Restaurant POS</h1>
      </div>

      <div className={styles.info}>
        <div className={styles.time}>{currentTime}</div>
        {currentOrder && (
          <div className={styles.orderInfo}>
            <span className={styles.orderType}>{currentOrder.orderType}</span>
            {currentOrder.table && (
              <span className={styles.tableNumber}>
                Table {currentOrder.table.tableNumber}
              </span>
            )}
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <button className={styles.actionButton}>
          <span className="material-icons">notifications</span>
        </button>
        <button className={styles.actionButton}>
          <span className="material-icons">settings</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
