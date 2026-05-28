import express from "express";
import Import from "../models/ImportModel.js";

const router = express.Router();


router.post("/add", async (req, res) => {
  try {
    const newImport = await Import.create(req.body);

    res.status(201).json({
      message: "Import added successfully",
      data: newImport
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating import",
      error: error.message
    });
  }
});
router.get("/all", async (req, res) => {
  try {
    const imports = await Import.find().populate("furnitureId");

    res.json(imports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const data = await Import.findById(req.params.id).populate("furnitureId");

    if (!data) {
      return res.status(404).json({ message: "Import not found" });
    }

    res.json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Import.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Import updated successfully",
      data: updated
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Import.findByIdAndDelete(req.params.id);

    res.json({
      message: "Import deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;