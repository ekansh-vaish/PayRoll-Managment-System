import express from "express";
import Expense from "../Models/Expense.js";
import { authMiddleware, adminMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// Employee: Submit expense
router.post("/addexpense", authMiddleware, async (req, res) => {
  const expense = new Expense({ ...req.body, employeeId: req.user.id });
  await expense.save();
  res.status(201).json(expense);
});

router.get("/allexpense", authMiddleware, async (req, res) => {
  const expenses = await Expense.find().populate("employeeId");
  res.json(expenses);
});


// Employee: View own expenses
router.get("/getexpense", authMiddleware, async (req, res) => {
  const expenses = await Expense.find({ employeeId: req.user.id });
  res.status(201).json(expenses);
});

router.put("/edit/:id", authMiddleware, adminMiddleware, async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(expense);
});

export default router;
