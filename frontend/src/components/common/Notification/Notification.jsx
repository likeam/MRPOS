import React, { useEffect } from "react";
import Button from "../Button/Button";
import styles from "./Notification.module.css";

const Notification = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
  isOpen,
}) => {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div className={`${styles.notification} ${styles[type]}`}>
      <div className={styles.content}>
        <span className={styles.message}>{message}</span>
        <Button
          variant="text"
          size="small"
          onClick={onClose}
          className={styles.closeButton}
        >
          &times;
        </Button>
      </div>
    </div>
  );
};

export default Notification;
