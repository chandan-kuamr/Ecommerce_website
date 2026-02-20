import { Request, Response } from "express";
import Product from "../models/product.models";

// ================= CREATE PRODUCT =================
// controllers/adminProduct.controllers.ts

export const createProduct = async (req: any, res: any) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file); // 👈 DEBUG (IMPORTANT)

    const { name, description, price } = req.body;

    const imagePath = req.file
      ? `/uploads/${req.file.filename}`
      : "";

    const product = await Product.create({
      name,
      description,
      price,
      image: imagePath
    });

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({ message: "Create product failed" });
  }
};



// ================= FETCH ALL PRODUCTS =================
export const fetchAllProducts = async (_req: Request, res: Response) => {
  try {
    const products = await Product.find();
    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: "Fetch products failed" });
  }
};

// ================= FETCH SINGLE PRODUCT =================
export const getSingleProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    res.status(200).json({ result: product });
  } catch (error) {
    res.status(500).json({ message: "Fetch product failed" });
  }
};

// ================= UPDATE PRODUCT =================
export const editSingleProduct = async (req: any, res: Response) => {
  try {
    const { name, description, price } = req.body;

    const updateData: any = {
      name,
      description,
      price
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    await Product.findByIdAndUpdate(req.params.id, updateData);

    res.json({ message: "Product updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Update failed" });
  }
};


// ================= DELETE PRODUCT =================
export const deleteSingleProduct = async (req: Request, res: Response) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};
