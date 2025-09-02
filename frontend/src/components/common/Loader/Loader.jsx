import React from "react";
import styles from "./Loader.module.css";

const Loader = ({ size = "medium", className = "" }) => {
  const loaderClass = `
    ${styles.loader} 
    ${styles[size]} 
    ${className}
  `.trim();

  return <div className={loaderClass}></div>;
};

export default Loader;
