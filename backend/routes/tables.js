import express from "express";
import {
  getTables,
  getTable,
  createTable,
  updateTable,
  deleteTable,
} from "../controllers/tableController.js";
import { validateTable } from "../middleware/validation.js";

const router = express.Router();

router.get("/", getTables);
router.get("/:id", getTable);
router.post("/", validateTable, createTable);
router.put("/:id", validateTable, updateTable);
router.delete("/:id", deleteTable);

export default router;
