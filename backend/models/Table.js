import mongoose from "mongoose";
import { TABLE_STATUS } from "../config/constants.js";

const tableSchema = new mongoose.Schema(
  {
    tableNumber: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
    capacity: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      required: true,
      enum: Object.values(TABLE_STATUS),
      default: TABLE_STATUS.AVAILABLE,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 50,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Table", tableSchema);
