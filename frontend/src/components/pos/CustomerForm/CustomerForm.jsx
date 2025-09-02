import React from "react";
import styles from "./CustomerForm.module.css";

const CustomerForm = ({ customerInfo, onChange }) => {
  const handleChange = (field, value) => {
    onChange({
      ...customerInfo,
      [field]: value,
    });
  };

  return (
    <div className={styles.customerForm}>
      <h3 className={styles.title}>Customer Information</h3>

      <div className={styles.formGroup}>
        <label htmlFor="customerName" className={styles.label}>
          Name *
        </label>
        <input
          type="text"
          id="customerName"
          value={customerInfo.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
          className={styles.input}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="customerPhone" className={styles.label}>
          Phone *
        </label>
        <input
          type="tel"
          id="customerPhone"
          value={customerInfo.phone || ""}
          onChange={(e) => handleChange("phone", e.target.value)}
          className={styles.input}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="customerAddress" className={styles.label}>
          Address *
        </label>
        <textarea
          id="customerAddress"
          value={customerInfo.address || ""}
          onChange={(e) => handleChange("address", e.target.value)}
          className={styles.textarea}
          rows={3}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="deliveryInstructions" className={styles.label}>
          Delivery Instructions
        </label>
        <textarea
          id="deliveryInstructions"
          value={customerInfo.instructions || ""}
          onChange={(e) => handleChange("instructions", e.target.value)}
          className={styles.textarea}
          rows={2}
        />
      </div>
    </div>
  );
};

export default CustomerForm;
