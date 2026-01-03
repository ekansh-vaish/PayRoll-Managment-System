import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./Routes/auth.js";
import salaryRoutes from "./Routes/salary.js";
import expenseRoutes from "./Routes/expense.js"
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/salary-slip", salaryRoutes);
app.use("/expense", expenseRoutes);

async function main() {
await mongoose.connect(process.env.MONGO_URI)
    
}
  main().then(() => {
    console.log("MongoDB connected");
  })
  .catch(err => console.error(err));

      app.listen(8080, () => console.log("Server running on port 8080"));
