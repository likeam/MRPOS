import React, { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import DailyReport from "../../components/dashboard/DailyReport/DailyReport";
import WeeklyReport from "../../components/dashboard/WeeklyReport/WeeklyReport";
import MonthlyReport from "../../components/dashboard/MonthlyReport/MonthlyReport";
import MenuManagement from "../../components/dashboard/MenuManagement/MenuManagement";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(
    location.pathname.split("/").pop() || "daily"
  );

  const tabs = [
    { id: "daily", label: "Daily Report", path: "/dashboard" },
    { id: "weekly", label: "Weekly Report", path: "/dashboard/weekly" },
    { id: "monthly", label: "Monthly Report", path: "/dashboard/monthly" },
    { id: "menu", label: "Menu Management", path: "/dashboard/menu" },
  ];

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Dashboard & Reports</h1>
        <p>Manage your restaurant's performance and menu</p>
      </div>

      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`${styles.tab} ${
              activeTab === tab.id ? styles.active : ""
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className={styles.content}>
        <Routes>
          <Route index element={<DailyReport />} />
          <Route path="weekly" element={<WeeklyReport />} />
          <Route path="monthly" element={<MonthlyReport />} />
          <Route path="menu" element={<MenuManagement />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
