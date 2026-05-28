import mongoose from "mongoose";

const importSchema = new mongoose.Schema({
  furnitureId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Furniture",
    required: true
  },

  importDate: {
    type: Date,
    required: true
  },

  quantity: {
    type: Number,
    required: true
  }
});

const Import = mongoose.model("Import", importSchema);

export default Import;