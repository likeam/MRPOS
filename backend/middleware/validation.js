import { body, validationResult } from "express-validator";

// Validation for menu items
export const validateMenuItem = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),
  body("price")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  body("category").notEmpty().withMessage("Category is required"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

// Validation for orders
export const validateOrder = [
  body("orderType")
    .isIn(["dine-in", "takeaway", "delivery"])
    .withMessage("Invalid order type"),
  body("items")
    .isArray({ min: 1 })
    .withMessage("Order must have at least one item"),
  body("items.*.menuItem").notEmpty().withMessage("Menu item is required"),
  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
  body("items.*.price")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

// Validation for tables
export const validateTable = [
  body("tableNumber")
    .notEmpty()
    .withMessage("Table number is required")
    .isInt({ min: 1 })
    .withMessage("Table number must be a positive integer"),
  body("capacity").isInt({ min: 1 }).withMessage("Capacity must be at least 1"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
