import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
employeeId: 
{ 
type:
mongoose.Schema.Types.ObjectId,
ref: "User"
},
description: String,
amount: Number,
status: 
{
type: String, 
enum: ["pending", "approved", "rejected"], 
default: "pending" },
createdAt: 
{ type: Date,
default: Date.now }
});

export default mongoose.model("Expense", expenseSchema);
