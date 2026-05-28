import mongoose from "mongoose";

const managerSchema = new mongoose.Schema({
  ManagerId: { type: String, required: true, unique: true },
  UserName: { type: String, required: true, unique: true },
  Password: { type: String, required: true }
});

const Manager= mongoose.model("Manager", managerSchema);
export default  managerSchema;