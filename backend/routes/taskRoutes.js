import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

/* GET tasks */
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

/* ADD task */
router.post("/", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

/* UPDATE task */
router.put("/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
});

/* DELETE task */
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
