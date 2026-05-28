import express from "express";
import Furniture from "../models/FurnitureModels.js";

const router = express.Router();

// CREATE
router.post("/add", async (req, res) => {
  try {
    const data = await Furniture.create(req.body);
    res.json({
      message: "Furniture added successfully",
      data
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    const data = await Furniture.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE
router.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Furniture.findOneAndUpdate(
      { _id: id },    
      req.body,
      { new: true }
    );

    res.json({
      message: "Updated successfully",
      data
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  try {
    await Furniture.findOneAndDelete({ FurnitureId: req.params.id });

    res.json({
      message: "Deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;