import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMenuItems } from "../../../store/slices/menuSlice";
import { addToOrder } from "../../../store/slices/orderSlice";
import Loader from "../../common/Loader/Loader";
import styles from "./MenuItemList.module.css";

const MenuItemList = ({ categoryId }) => {
  const dispatch = useDispatch();
  const { menuItems, loading } = useSelector((state) => state.menu);

  useEffect(() => {
    dispatch(fetchMenuItems());
  }, [dispatch]);

  const filteredItems = categoryId
    ? menuItems.filter((item) => item.category._id === categoryId)
    : menuItems;

  const handleAddToOrder = (item) => {
    dispatch(
      addToOrder({
        menuItem: item._id,
        name: item.name,
        price: item.price,
        quantity: 1,
      })
    );
  };

  if (loading) {
    return (
      <div className={styles.menuItemList}>
        <div className={styles.loading}>
          <Loader size="medium" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.menuItemList}>
      <h2 className={styles.title}>Menu Items</h2>

      <div className={styles.itemsGrid}>
        {filteredItems.map((item) => (
          <div key={item._id} className={styles.menuItem}>
            <div className={styles.itemImage}>
              {item.image ? (
                <img src={item.image} alt={item.name} />
              ) : (
                <div className={styles.placeholderImage}>
                  <span className="material-icons">restaurant_menu</span>
                </div>
              )}
            </div>

            <div className={styles.itemInfo}>
              <h3 className={styles.itemName}>{item.name}</h3>
              <p className={styles.itemDescription}>{item.description}</p>
              <div className={styles.itemFooter}>
                <span className={styles.itemPrice}>
                  ${item.price.toFixed(2)}
                </span>
                <button
                  className={styles.addButton}
                  onClick={() => handleAddToOrder(item)}
                  disabled={!item.isAvailable}
                >
                  <span className="material-icons">add</span>
                </button>
              </div>
            </div>

            {!item.isAvailable && (
              <div className={styles.unavailableOverlay}>
                <span>Unavailable</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuItemList;
