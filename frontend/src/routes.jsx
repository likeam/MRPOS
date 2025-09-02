import React from "react";
import { Routes, Route } from "react-router-dom";
import POS from "./pages/POS/POS";
import Dashboard from "./pages/Dashboard/Dashboard";
import Orders from "./pages/Orders/Orders";

import MenuManagement from "./components/dashboard/MenuManagement/MenuManagement";
import DailyReport from "./components/dashboard/DailyReport/DailyReport";
import WeeklyReport from "./components/dashboard/WeeklyReport/WeeklyReport";
import MonthlyReport from "./components/dashboard/MonthlyReport/MonthlyReport";
import Settings from "./pages/Settings/Settings";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<POS />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<DailyReport />} />
        <Route path="weekly" element={<WeeklyReport />} />
        <Route path="monthly" element={<MonthlyReport />} />
        <Route path="menu" element={<MenuManagement />} />
      </Route>
      <Route path="/menu" element={<MenuManagement />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
};

export default AppRoutes;
