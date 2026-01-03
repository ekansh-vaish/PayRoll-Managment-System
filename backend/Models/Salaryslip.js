import mongoose from "mongoose";

const salarySlipSchema = new mongoose.Schema({
employeeId:
{ 
type: mongoose.Schema.Types.ObjectId,
ref: "User" },
month: String,
amount: Number,
createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("SalarySlip", salarySlipSchema);
