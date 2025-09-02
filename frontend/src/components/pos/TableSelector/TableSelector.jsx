import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTables } from "../../../store/slices/tableSlice";
import Loader from "../../common/Loader/Loader";
import styles from "./TableSelector.module.css";

const TableSelector = ({ selectedTable, onSelectTable }) => {
  const dispatch = useDispatch();
  const { tables, loading } = useSelector((state) => state.table);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  // Create a grid of 20 tables (4x5)
  const tableGrid = [];
  for (let i = 1; i <= 20; i++) {
    const table = tables.find((t) => t.tableNumber === i);
    tableGrid.push(
      table || {
        tableNumber: i,
        status: "available",
        capacity: 4,
        location: "Main Hall",
      }
    );
  }

  const getTableStatusClass = (status) => {
    switch (status) {
      case "available":
        return styles.available;
      case "occupied":
        return styles.occupied;
      case "reserved":
        return styles.reserved;
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className={styles.tableSelector}>
        <h3 className={styles.title}>Select Table</h3>
        <div className={styles.loading}>
          <Loader size="small" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tableSelector}>
      <h3 className={styles.title}>Select Table</h3>

      <div className={styles.search}>
        <input
          type="text"
          placeholder="Search tables..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.tablesGrid}>
        {tableGrid.map((table) => (
          <button
            key={table.tableNumber}
            className={`${styles.tableButton} ${getTableStatusClass(
              table.status
            )} ${
              selectedTable?.tableNumber === table.tableNumber
                ? styles.selected
                : ""
            }`}
            onClick={() => table.status === "available" && onSelectTable(table)}
            disabled={table.status !== "available"}
          >
            <div className={styles.tableNumber}>{table.tableNumber}</div>
            <div className={styles.tableInfo}>
              <span className={styles.capacity}>{table.capacity} seats</span>
              <span className={styles.location}>{table.location}</span>
            </div>
            <div className={styles.tableStatus}>{table.status}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TableSelector;
