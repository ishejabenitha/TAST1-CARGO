import express from "express";
import Export from "../models/ExportModels.js";

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const { FurnitureId, ExportDate, Quantity } = req.body;

    const newExport = new Export({
      FurnitureId,
      ExportDate,
      Quantity
    });

    const saved = await newExport.save();

    res.status(201).json({
      message: "Export created successfully",
      saved
    });

  } catch (error) {
    res.status(500).json({ message: "export not created" });
  }
});

router.get("/all", async (req, res) => {
  try {
    const exports = await Export.find().populate("FurnitureId");

    res.status(200).json(exports);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/select/:id", async (req, res) => {
  try {
    const exportData = await Export.findById(req.params.id).populate("FurnitureId");

    if (!exportData) {
      return res.status(404).json({ message: "Export not found" });
    }

    res.status(200).json(exportData);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const deleted = await Export.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Export not found" });
    }

    res.status(200).json({ message: "Export deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;