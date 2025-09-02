import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReports } from "../../../store/slices/reportSlice";
import { formatCurrency } from "../../../utils/helpers";
import Loader from "../../common/Loader/Loader";
import styles from "./WeeklyReport.module.css";

const WeeklyReport = () => {
  const dispatch = useDispatch();
  const { weeklyReport, loading, error } = useSelector((state) => state.report);
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeek());

  useEffect(() => {
    dispatch(fetchReports({ type: "weekly", startDate: selectedWeek }));
  }, [dispatch, selectedWeek]);

  function getCurrentWeek() {
    const today = new Date();
    const firstDayOfYear = new Date(today.getFullYear(), 0, 1);
    const pastDaysOfYear = (today - firstDayOfYear) / 86400000;
    return `${today.getFullYear()}-W${Math.ceil(
      (pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7
    )}`;
  }

  const handleWeekChange = (e) => {
    setSelectedWeek(e.target.value);
  };

  if (loading) {
    return (
      <div className={styles.weeklyReport}>
        <div className={styles.loadingContainer}>
          <Loader size="large" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.weeklyReport}>
        <div className={styles.error}>
          <p>Error loading weekly report: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.weeklyReport}>
      <div className={styles.header}>
        <h2>Weekly Sales Report</h2>
        <div className={styles.weekSelector}>
          <label htmlFor="reportWeek">Select Week:</label>
          <input
            type="week"
            id="reportWeek"
            value={selectedWeek}
            onChange={handleWeekChange}
          />
        </div>
      </div>

      {weeklyReport ? (
        <>
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h3>Total Orders</h3>
              <p className={styles.summaryValue}>{weeklyReport.totalOrders}</p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Total Revenue</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(weeklyReport.totalRevenue)}
              </p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Average Daily Revenue</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(weeklyReport.totalRevenue / 7)}
              </p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Average Order Value</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(
                  weeklyReport.totalOrders > 0
                    ? weeklyReport.totalRevenue / weeklyReport.totalOrders
                    : 0
                )}
              </p>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Sales by Order Type</h3>
            <div className={styles.orderTypeBreakdown}>
              {Object.entries(weeklyReport.orderTypeBreakdown || {}).map(
                ([type, data]) => (
                  <div key={type} className={styles.orderTypeItem}>
                    <span className={styles.orderTypeLabel}>
                      {type === "dineIn"
                        ? "Dine In"
                        : type === "takeaway"
                        ? "Takeaway"
                        : "Delivery"}
                    </span>
                    <div className={styles.orderTypeData}>
                      <span>{data.orders} orders</span>
                      <span>{formatCurrency(data.revenue)}</span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className={styles.section}>
            <h3>Top Selling Menu Items</h3>
            <div className={styles.menuItemsTable}>
              <div className={styles.tableHeader}>
                <span>Item</span>
                <span>Quantity</span>
                <span>Revenue</span>
                <span>% of Total</span>
              </div>
              {weeklyReport.menuItemSales &&
              weeklyReport.menuItemSales.length > 0 ? (
                weeklyReport.menuItemSales
                  .sort((a, b) => b.revenue - a.revenue)
                  .slice(0, 15)
                  .map((item) => (
                    <div key={item.menuItem._id} className={styles.tableRow}>
                      <span>{item.menuItem.name}</span>
                      <span>{item.quantity}</span>
                      <span>{formatCurrency(item.revenue)}</span>
                      <span>
                        {(
                          (item.revenue / weeklyReport.totalRevenue) *
                          100
                        ).toFixed(1)}
                        %
                      </span>
                    </div>
                  ))
              ) : (
                <p className={styles.noData}>No sales data available</p>
              )}
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.printButton}
              onClick={() => window.print()}
            >
              Print Report
            </button>
          </div>
        </>
      ) : (
        <p className={styles.noData}>No data available for selected week</p>
      )}
    </div>
  );
};

export default WeeklyReport;
