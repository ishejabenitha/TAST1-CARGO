import mongoose from "mongoose";

const exportSchema = new mongoose.Schema({
  FurnitureId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Furniture",
    required: true
  },
  ExportDate: {
    type: Date,
    required: true
  },
  Quantity: {
    type: Number,
    required: true
  }
});

export default mongoose.model("Export", exportSchema);