import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import { generateToken } from "../middlewares/auth.js";
const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  const { email, password, role } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User(
    { 
      email,
       password: hashedPassword, 
       role
       }
  );
  await user.save();

  const payload = 
  {
  id : user.id,
  email : user.email,
    
  }

  const token = generateToken(payload)

res.cookie("token", token,
   { httpOnly: true,
   secure: true,  
 sameSite: "lax",
 maxAge : 24* 60 * 60 * 1000,
});

 return  res.status(201).json({message : "Succussfully registered",user,token : token});
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

  const payload = {
    id : user.id,
    email : user.email,
    role : user.role
  }

  const token = generateToken(payload);
  res.cookie("token", token,
   { httpOnly: true,
   secure: process.env.NODE_ENV === "production",  
 sameSite: "lax",
 maxAge : 24* 60 * 60 * 1000,
});

   return res.status(201).json({message : "Login Successfully",payload,token});

});

router.post("/logout",async(req,res) =>
{
res.clearCookie("token",{
httpOnly : true,
  secure: process.env.NODE_ENV === "production",
sameSite : "lax"
})  
res.status(200).json({Message : "Logged Out Successfully"})
})

export default router;
