import mongoose from "mongoose";

const exportSchema = new mongoose.Schema({
  FurnitureId:Number,
  ExportDate:Date,
  Quantity:Number
    
  }
);

export default mongoose.model("Export", exportSchema);