import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCategories } from "../../../store/slices/menuSlice";
import Loader from "../../common/Loader/Loader";
import styles from "./CategorySelector.module.css";

const CategorySelector = ({ activeCategory, onSelectCategory }) => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.menu);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) {
    return (
      <div className={styles.categorySelector}>
        <h3 className={styles.title}>Categories</h3>
        <div className={styles.loading}>
          <Loader size="small" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.categorySelector}>
      <h3 className={styles.title}>Categories</h3>
      <div className={styles.categoryList}>
        <button
          className={`${styles.categoryButton} ${
            activeCategory === null ? styles.active : ""
          }`}
          onClick={() => onSelectCategory(null)}
        >
          All Items
        </button>

        {categories.map((category) => (
          <button
            key={category._id}
            className={`${styles.categoryButton} ${
              activeCategory === category._id ? styles.active : ""
            }`}
            onClick={() => onSelectCategory(category._id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
