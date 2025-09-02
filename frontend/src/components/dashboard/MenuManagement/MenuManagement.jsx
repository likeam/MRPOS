import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMenuItems,
  fetchCategories,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  createCategory,
} from "../../../store/slices/menuSlice";
import { formatCurrency } from "../../../utils/helpers";
import Loader from "../../common/Loader/Loader";
import Modal from "../../common/Modal/Modal";
import Button from "../../common/Button/Button";
import styles from "./MenuManagement.module.css";

const MenuManagement = () => {
  const dispatch = useDispatch();
  const { menuItems, categories, loading, error } = useSelector(
    (state) => state.menu
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    isAvailable: true,
  });
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    // Fetch data when component mounts
    dispatch(fetchMenuItems());
    dispatch(fetchCategories());
  }, [dispatch]);

  // Log state for debugging
  useEffect(() => {
    console.log("Menu items:", menuItems);
    console.log("Categories:", categories);
    console.log("Loading:", loading);
    console.log("Error:", error);
  }, [menuItems, categories, loading, error]);

  const handleAddItem = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: categories.length > 0 ? categories[0]._id : "",
      isAvailable: true,
    });
    setIsAddModalOpen(true);
  };

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      description: item.description || "",
      price: item.price.toString(),
      category: item.category._id,
      isAvailable: item.isAvailable,
    });
    setIsEditModalOpen(true);
  };

  const handleAddCategory = () => {
    setCategoryForm({
      name: "",
      description: "",
    });
    setIsCategoryModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const itemData = {
      ...formData,
      price: parseFloat(formData.price),
    };

    if (isAddModalOpen) {
      dispatch(createMenuItem(itemData));
    } else if (isEditModalOpen) {
      dispatch(updateMenuItem({ id: selectedItem._id, data: itemData }));
    }

    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
  };

  const handleCategorySubmit = (e) => {
    e.preventDefault();
    dispatch(createCategory(categoryForm));
    setIsCategoryModalOpen(false);
  };

  const handleDeleteItem = (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      dispatch(deleteMenuItem(id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCategoryInputChange = (e) => {
    const { name, value } = e.target;
    setCategoryForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return (
      <div className={styles.menuManagement}>
        <div className={styles.loadingContainer}>
          <Loader size="large" />
          <p>Loading menu data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.menuManagement}>
      <div className={styles.header}>
        <h2>Menu Management</h2>
        <div className={styles.actions}>
          <Button onClick={handleAddItem}>Add Menu Item</Button>
          <Button variant="secondary" onClick={handleAddCategory}>
            Add Category
          </Button>
        </div>
      </div>

      {error && (
        <div className={styles.error}>
          <p>Error: {error.message || error}</p>
          <Button
            onClick={() => {
              dispatch(fetchMenuItems());
              dispatch(fetchCategories());
            }}
          >
            Retry
          </Button>
        </div>
      )}

      <div className={styles.menuList}>
        <h3>Menu Items ({menuItems.length})</h3>
        {menuItems && menuItems.length > 0 ? (
          <div className={styles.itemsGrid}>
            {menuItems.map((item) => (
              <div key={item._id} className={styles.menuItemCard}>
                <div className={styles.itemHeader}>
                  <h4>{item.name}</h4>
                  <span
                    className={`${styles.availability} ${
                      item.isAvailable ? styles.available : styles.unavailable
                    }`}
                  >
                    {item.isAvailable ? "Available" : "Unavailable"}
                  </span>
                </div>
                <p className={styles.description}>
                  {item.description || "No description"}
                </p>
                <div className={styles.itemDetails}>
                  <span className={styles.price}>
                    {formatCurrency(item.price)}
                  </span>
                  <span className={styles.category}>
                    {item.category?.name || "Uncategorized"}
                  </span>
                </div>
                <div className={styles.itemActions}>
                  <Button
                    size="small"
                    variant="secondary"
                    onClick={() => handleEditItem(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    variant="danger"
                    onClick={() => handleDeleteItem(item._id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.noData}>
            <p>No menu items found</p>
            <Button onClick={handleAddItem}>Add Your First Menu Item</Button>
          </div>
        )}
      </div>

      <div className={styles.categoriesSection}>
        <h3>Categories ({categories.length})</h3>
        {categories && categories.length > 0 ? (
          <div className={styles.categoriesList}>
            {categories.map((category) => (
              <div key={category._id} className={styles.categoryCard}>
                <h4>{category.name}</h4>
                {category.description && <p>{category.description}</p>}
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.noData}>
            <p>No categories found</p>
            <Button onClick={handleAddCategory}>Add Your First Category</Button>
          </div>
        )}
      </div>

      {/* Add/Edit Menu Item Modal */}
      <Modal
        isOpen={isAddModalOpen || isEditModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setIsEditModalOpen(false);
        }}
        title={isAddModalOpen ? "Add Menu Item" : "Edit Menu Item"}
        size="medium"
      >
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="price">Price *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              {categories && categories.length > 0 ? (
                categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))
              ) : (
                <option value="">No categories available</option>
              )}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleInputChange}
              />
              Available
            </label>
          </div>
          <div className={styles.formActions}>
            <Button type="submit">
              {isAddModalOpen ? "Add Item" : "Update Item"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsAddModalOpen(false);
                setIsEditModalOpen(false);
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Add Category Modal */}
      <Modal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title="Add Category"
        size="small"
      >
        <form onSubmit={handleCategorySubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="categoryName">Name *</label>
            <input
              type="text"
              id="categoryName"
              name="name"
              value={categoryForm.name}
              onChange={handleCategoryInputChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="categoryDescription">Description</label>
            <textarea
              id="categoryDescription"
              name="description"
              value={categoryForm.description}
              onChange={handleCategoryInputChange}
              rows={3}
            />
          </div>
          <div className={styles.formActions}>
            <Button type="submit">Add Category</Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsCategoryModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MenuManagement;
