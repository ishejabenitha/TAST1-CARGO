import mongoose from "mongoose";

const importSchema = new mongoose.Schema({
  furnitureId: Number,

  importDate:Date,
  
  quantity: Number,
 
});

const Import = mongoose.model("Import", importSchema);

export default Import;