import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReports } from "../../../store/slices/reportSlice";
import { formatCurrency, formatDate } from "../../../utils/helpers";
import Loader from "../../common/Loader/Loader";
import styles from "./DailyReport.module.css";

const DailyReport = () => {
  const dispatch = useDispatch();
  const { dailyReport, loading, error } = useSelector((state) => state.report);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    dispatch(fetchReports({ type: "daily", startDate: selectedDate }));
  }, [dispatch, selectedDate]);

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  if (loading) {
    return (
      <div className={styles.dailyReport}>
        <div className={styles.loadingContainer}>
          <Loader size="large" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.dailyReport}>
        <div className={styles.error}>
          <p>Error loading daily report: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dailyReport}>
      <div className={styles.header}>
        <h2>Daily Sales Report</h2>
        <div className={styles.dateSelector}>
          <label htmlFor="reportDate">Select Date:</label>
          <input
            type="date"
            id="reportDate"
            value={selectedDate}
            onChange={handleDateChange}
          />
        </div>
      </div>

      {dailyReport ? (
        <>
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h3>Total Orders</h3>
              <p className={styles.summaryValue}>{dailyReport.totalOrders}</p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Total Revenue</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(dailyReport.totalRevenue)}
              </p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Average Order Value</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(
                  dailyReport.totalOrders > 0
                    ? dailyReport.totalRevenue / dailyReport.totalOrders
                    : 0
                )}
              </p>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Sales by Order Type</h3>
            <div className={styles.orderTypeBreakdown}>
              {Object.entries(dailyReport.orderTypeBreakdown || {}).map(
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
              </div>
              {dailyReport.menuItemSales &&
              dailyReport.menuItemSales.length > 0 ? (
                dailyReport.menuItemSales
                  .sort((a, b) => b.quantity - a.quantity)
                  .slice(0, 10)
                  .map((item) => (
                    <div key={item.menuItem._id} className={styles.tableRow}>
                      <span>{item.menuItem.name}</span>
                      <span>{item.quantity}</span>
                      <span>{formatCurrency(item.revenue)}</span>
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
        <p className={styles.noData}>No data available for selected date</p>
      )}
    </div>
  );
};

export default DailyReport;
