import mongoose from "mongoose";

const ManagerSchema = new mongoose.Schema({
  ManagerId: Number,
  UserName: String,
  Password: String
});

export default mongoose.model("Manager", ManagerSchema);