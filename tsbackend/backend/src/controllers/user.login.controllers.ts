import { Request, Response } from "express";
import User from "../models/user.models";
import bcrypt from "bcryptjs";

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { identifier, password } = req.body;

    // Validate input
    if (!identifier || !password) {
      return res.status(400).json({
        message: "Email/Mobile and password are required"
      });
    }

    // Find user
    const user = await User.findOne({
      $or: [{ email: identifier }, { number: identifier }]
    });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    // ✅ Compare hashed password
    const isMatch =  ( user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    // ✅ Success
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Login failed"
    });
  }
};
