import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import CategorySelector from "../CategorySelector/CategorySelector";
import MenuItemList from "../MenuItemList/MenuItemList";
import OrderSummary from "../OrderSummary/OrderSummary";
import TableSelector from "../TableSelector/TableSelector";
import CustomerForm from "../CustomerForm/CustomerForm";
import {
  setOrderType,
  setTable,
  setCustomer,
} from "../../../store/slices/orderSlice";
import styles from "./OrderPanel.module.css";

const OrderPanel = () => {
  const dispatch = useDispatch();
  const { currentOrder } = useSelector((state) => state.order);
  const [activeCategory, setActiveCategory] = useState(null);

  const handleOrderTypeChange = (type) => {
    dispatch(setOrderType(type));
  };

  const handleTableSelect = (table) => {
    dispatch(setTable(table));
  };

  const handleCustomerInfoChange = (customerInfo) => {
    dispatch(setCustomer(customerInfo));
  };

  return (
    <div className={styles.orderPanel}>
      <div className={styles.sidebar}>
        <div className={styles.orderTypeSelector}>
          <h3 className={styles.sectionTitle}>Order Type</h3>
          <div className={styles.orderTypeButtons}>
            <button
              className={`${styles.orderTypeButton} ${
                currentOrder?.orderType === "dine-in" ? styles.active : ""
              }`}
              onClick={() => handleOrderTypeChange("dine-in")}
            >
              Dine In
            </button>
            <button
              className={`${styles.orderTypeButton} ${
                currentOrder?.orderType === "takeaway" ? styles.active : ""
              }`}
              onClick={() => handleOrderTypeChange("takeaway")}
            >
              Takeaway
            </button>
            <button
              className={`${styles.orderTypeButton} ${
                currentOrder?.orderType === "delivery" ? styles.active : ""
              }`}
              onClick={() => handleOrderTypeChange("delivery")}
            >
              Delivery
            </button>
          </div>
        </div>

        {currentOrder?.orderType === "dine-in" && (
          <TableSelector
            selectedTable={currentOrder.table}
            onSelectTable={handleTableSelect}
          />
        )}

        {currentOrder?.orderType === "delivery" && (
          <CustomerForm
            customerInfo={currentOrder.customer || {}}
            onChange={handleCustomerInfoChange}
          />
        )}

        <CategorySelector
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </div>

      <div className={styles.mainContent}>
        <MenuItemList categoryId={activeCategory} />
      </div>

      <div className={styles.orderSummary}>
        <OrderSummary />
      </div>
    </div>
  );
};

export default OrderPanel;
