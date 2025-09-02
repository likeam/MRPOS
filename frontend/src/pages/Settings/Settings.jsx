import React, { useState } from "react";
import styles from "./Settings.module.css";

const Settings = () => {
  const [settings, setSettings] = useState({
    restaurantName: "My Restaurant",
    address: "123 Main Street, City, Country",
    phone: "+92 300 1234567",
    email: "info@myrestaurant.com",
    serviceCharge: 10,
    deliveryCharge: 200,
    taxRate: 13,
    currency: "PKR",
    printerIp: "192.168.1.100",
    whatsappIntegration: true,
    autoPrint: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Save settings to localStorage or backend
    localStorage.setItem("restaurantSettings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  const handleReset = () => {
    if (
      window.confirm("Are you sure you want to reset all settings to default?")
    ) {
      setSettings({
        restaurantName: "My Restaurant",
        address: "123 Main Street, City, Country",
        phone: "+92 300 1234567",
        email: "info@myrestaurant.com",
        serviceCharge: 10,
        deliveryCharge: 200,
        taxRate: 13,
        currency: "PKR",
        printerIp: "192.168.1.100",
        whatsappIntegration: true,
        autoPrint: false,
      });
    }
  };

  return (
    <div className={styles.settings}>
      <div className={styles.header}>
        <h1>Settings</h1>
        <p>Configure your restaurant POS system</p>
      </div>

      <form onSubmit={handleSave} className={styles.settingsForm}>
        <div className={styles.section}>
          <h2>Restaurant Information</h2>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label htmlFor="restaurantName">Restaurant Name</label>
              <input
                type="text"
                id="restaurantName"
                name="restaurantName"
                value={settings.restaurantName}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={settings.address}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone Number</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={settings.phone}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={settings.email}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Pricing & Charges (PKR)</h2>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label htmlFor="serviceCharge">Service Charge (%)</label>
              <input
                type="number"
                id="serviceCharge"
                name="serviceCharge"
                value={settings.serviceCharge}
                onChange={handleInputChange}
                min="0"
                max="30"
                step="0.5"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="deliveryCharge">Delivery Charge (PKR)</label>
              <input
                type="number"
                id="deliveryCharge"
                name="deliveryCharge"
                value={settings.deliveryCharge}
                onChange={handleInputChange}
                min="0"
                step="10"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="taxRate">Tax Rate (%)</label>
              <input
                type="number"
                id="taxRate"
                name="taxRate"
                value={settings.taxRate}
                onChange={handleInputChange}
                min="0"
                max="30"
                step="0.1"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="currency">Currency</label>
              <select
                id="currency"
                name="currency"
                value={settings.currency}
                onChange={handleInputChange}
                disabled // PKR is fixed for Pakistani restaurants
              >
                <option value="PKR">PKR (₨)</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Hardware & Integration</h2>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label htmlFor="printerIp">Printer IP Address</label>
              <input
                type="text"
                id="printerIp"
                name="printerIp"
                value={settings.printerIp}
                onChange={handleInputChange}
                placeholder="192.168.1.100"
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="whatsappIntegration"
                  checked={settings.whatsappIntegration}
                  onChange={handleInputChange}
                />
                Enable WhatsApp Integration
              </label>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="autoPrint"
                  checked={settings.autoPrint}
                  onChange={handleInputChange}
                />
                Auto-Print Kitchen Orders
              </label>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleReset}
            className={styles.resetButton}
          >
            Reset to Default
          </button>
          <button type="submit" className={styles.saveButton}>
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
