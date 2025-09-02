import Order from "../models/Order.js";
import Table from "../models/Table.js";
import { ORDER_TYPES, ORDER_STATUS } from "../config/constants.js";
import { printKitchenOrder } from "../services/printerService.js";

// Get all orders
export const getOrders = async (req, res) => {
  try {
    const { status, type, startDate, endDate } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (type) filter.orderType = type;

    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const orders = await Order.find(filter)
      .populate("items.menuItem")
      .populate("table")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single order
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.menuItem")
      .populate("table");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const orderData = {
      ...req.body,
      status: ORDER_STATUS.PENDING,
    };

    const order = new Order(orderData);
    const savedOrder = await order.save();

    // If it's a dine-in order, update table status
    if (savedOrder.orderType === ORDER_TYPES.DINE_IN && savedOrder.table) {
      await Table.findByIdAndUpdate(savedOrder.table, { status: "occupied" });
    }

    // Print kitchen order for new items
    await printKitchenOrder(savedOrder);

    await savedOrder.populate("items.menuItem");
    await savedOrder.populate("table");

    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update an order
export const updateOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Check if items are being updated for kitchen printing
    const itemsUpdated =
      req.body.items &&
      JSON.stringify(req.body.items) !== JSON.stringify(order.items);

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate("items.menuItem")
      .populate("table");

    // Print kitchen order for updated items if needed
    if (itemsUpdated) {
      await printKitchenOrder(updatedOrder, true);
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate("items.menuItem")
      .populate("table");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // If order is completed and it's a dine-in order, free up the table
    if (
      status === ORDER_STATUS.COMPLETED &&
      order.orderType === ORDER_TYPES.DINE_IN &&
      order.table
    ) {
      await Table.findByIdAndUpdate(order.table, { status: "available" });
    }

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete an order
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // If it's a dine-in order, free up the table
    if (order.orderType === ORDER_TYPES.DINE_IN && order.table) {
      await Table.findByIdAndUpdate(order.table, { status: "available" });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
