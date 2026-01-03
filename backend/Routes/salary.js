import express from "express";
import SalarySlip from "../Models/Salaryslip.js";
import { authMiddleware, adminMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// Admin: Create salary slip for a specific employee
router.post("/addsalary/:id",adminMiddleware,authMiddleware, async (req, res) => {
  try {
    const empId = req.params.id;
    const { month, amount } = req.body;

    const EmpSalary = new SalarySlip({
      employeeId: empId,
      month,
      amount,
      createdAt: Date.now()
    });

    const addsalary = await EmpSalary.save();

    res.status(201).json({
      message: "Salary slip successfully added",
      data: addsalary
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating salary slip", error });
  }
});


router.get("/getsalary", authMiddleware, async (req, res) => {
  try {
    const slips = await SalarySlip.find({ employeeId: req.user.id });
    res.json(slips);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch slips" });
  }
});


export default router;
