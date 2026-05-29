import express from "express";
import Manager from "../models/ManagerModels.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const manager = await Manager.create(req.body);
    

    res.status(201).json({
      message: "Manager registered successfully",
      manager
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/login", async (req, res) => {

  try {

    const { UserName, Password } = req.body;

    const user = await Manager.findOne({
      UserName,
      Password
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    res.json({
      message: "Login successful",
      user
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});


router.get("/all", async (req, res) => {
  const managers = await Manager.find();
  res.json(managers);
});


router.get("/:id", async (req, res) => {
  const manager = await Manager.findOne({ managerId: req.params.id });

  if (!manager) {
    return res.status(404).json({ message: "Manager not found" });
  }

  res.json(manager);
});

router.put("/update/:_id", async (req, res) => {
  try {
    const updated = await Manager.findByIdAndUpdate(
      { managerId: req.params._id },
      req.body,
      { new: true }
    );

    res.json({
      message: "Manager updated successfully",
      updated
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Manager.findByIdAndDelete({ managerId: req.params.id });

    res.json({
      message: "Manager deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;