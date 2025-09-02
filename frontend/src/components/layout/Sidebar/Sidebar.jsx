import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: "pos", label: "POS", icon: "point_of_sale", path: "/" },
    { id: "orders", label: "Orders", icon: "receipt", path: "/orders" },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "dashboard",
      path: "/dashboard",
    },
    {
      id: "menu",
      label: "Menu Management",
      icon: "restaurant_menu",
      path: "/menu",
    },
    { id: "settings", label: "Settings", icon: "settings", path: "/settings" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>Restaurant POS</h2>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.menu}>
          {menuItems.map((item) => (
            <li key={item.id} className={styles.menuItem}>
              <button
                className={`${styles.menuButton} ${
                  isActive(item.path) ? styles.active : ""
                }`}
                onClick={() => navigate(item.path)}
              >
                <span className="material-icons">{item.icon}</span>
                <span className={styles.menuLabel}>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.restaurantInfo}>
          <h3>Sunset Restaurant</h3>
          <p>Today's Sales: $1,250.00</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
