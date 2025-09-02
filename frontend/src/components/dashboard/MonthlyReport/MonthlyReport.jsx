import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReports } from "../../../store/slices/reportSlice";
import { formatCurrency } from "../../../utils/helpers";
import Loader from "../../common/Loader/Loader";
import styles from "./MonthlyReport.module.css";

const MonthlyReport = () => {
  const dispatch = useDispatch();
  const { monthlyReport, loading, error } = useSelector(
    (state) => state.report
  );
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  useEffect(() => {
    dispatch(fetchReports({ type: "monthly", startDate: selectedMonth }));
  }, [dispatch, selectedMonth]);

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value);
  };

  if (loading) {
    return (
      <div className={styles.monthlyReport}>
        <div className={styles.loadingContainer}>
          <Loader size="large" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.monthlyReport}>
        <div className={styles.error}>
          <p>Error loading monthly report: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.monthlyReport}>
      <div className={styles.header}>
        <h2>Monthly Sales Report</h2>
        <div className={styles.monthSelector}>
          <label htmlFor="reportMonth">Select Month:</label>
          <input
            type="month"
            id="reportMonth"
            value={selectedMonth}
            onChange={handleMonthChange}
          />
        </div>
      </div>

      {monthlyReport ? (
        <>
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h3>Total Orders</h3>
              <p className={styles.summaryValue}>{monthlyReport.totalOrders}</p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Total Revenue</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(monthlyReport.totalRevenue)}
              </p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Average Daily Revenue</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(monthlyReport.totalRevenue / 30)}
              </p>
            </div>
            <div className={styles.summaryCard}>
              <h3>Average Order Value</h3>
              <p className={styles.summaryValue}>
                {formatCurrency(
                  monthlyReport.totalOrders > 0
                    ? monthlyReport.totalRevenue / monthlyReport.totalOrders
                    : 0
                )}
              </p>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Sales by Order Type</h3>
            <div className={styles.orderTypeBreakdown}>
              {Object.entries(monthlyReport.orderTypeBreakdown || {}).map(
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
                      <span>
                        {(
                          (data.revenue / monthlyReport.totalRevenue) *
                          100
                        ).toFixed(1)}
                        %
                      </span>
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
                <span>Category</span>
                <span>Quantity</span>
                <span>Revenue</span>
                <span>% of Total</span>
              </div>
              {monthlyReport.menuItemSales &&
              monthlyReport.menuItemSales.length > 0 ? (
                monthlyReport.menuItemSales
                  .sort((a, b) => b.revenue - a.revenue)
                  .slice(0, 20)
                  .map((item) => (
                    <div key={item.menuItem._id} className={styles.tableRow}>
                      <span>{item.menuItem.name}</span>
                      <span>
                        {item.menuItem.category?.name || "Uncategorized"}
                      </span>
                      <span>{item.quantity}</span>
                      <span>{formatCurrency(item.revenue)}</span>
                      <span>
                        {(
                          (item.revenue / monthlyReport.totalRevenue) *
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
            <button className={styles.exportButton}>Export to CSV</button>
          </div>
        </>
      ) : (
        <p className={styles.noData}>No data available for selected month</p>
      )}
    </div>
  );
};

export default MonthlyReport;
