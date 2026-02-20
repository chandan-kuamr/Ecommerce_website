import { Request, Response } from "express";
import User from "../models/user.models";
import bcrypt from "bcryptjs";


export const signupUser = async (req: Request, res: Response) => {
  try {
    const { name, number, email, password, role } = req.body;

    console.log("PASSWORD RECEIVED:", password); // 🔍 debug

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const numberExists = await User.findOne({ number });
    if (numberExists) {
      return res.status(400).json({ message: "Mobile number already registered" });
    }

    // const hashedPassword = await bcrypt.hash(password, 10);
    // console.log("HASHED:", hashedPassword); 

    await User.create({
      name,
      number,
      email,
      password,
      role
    });

    res.status(201).json({
      message: "Signup successful"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Signup failed" });
  }
};


