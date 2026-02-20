
import { Request, Response } from "express";
import User from "../models/user.models";

// ✅ GET ALL USERS
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// ✅ DELETE USER
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};

// ✅ UPDATE USER ROLE
export const updateUserRole = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    await User.findByIdAndUpdate(id, { role });

    res.status(200).json({ message: "User role updated" });
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};
