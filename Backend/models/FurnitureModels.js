import mongoose from "mongoose";

const furnitureSchema = new mongoose.Schema({
  FurnitureId: String,
  FurnitureName: String,
  FurnitureOwnerName: String
});

const Furniture = mongoose.model("Furniture", furnitureSchema);

export default Furniture;