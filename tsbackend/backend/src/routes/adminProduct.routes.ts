import { Router } from "express";
import { upload } from "../middlewares/upload";
import {
  createProduct,
  fetchAllProducts,
  getSingleProduct,
  editSingleProduct,
  deleteSingleProduct
} from "../controllers/adminProduct.controllers";

const router = Router();

router.post(
  "/createProduct",
  upload.single("image"), 
  createProduct
);

router.put(
  "/editSingleProduct/:id",
  upload.single("image"),
  editSingleProduct
);

router.get("/fetchAllProducts", fetchAllProducts);
router.get("/getSingleProduct/:id", getSingleProduct);
router.delete("/deleteSingleProduct/:id", deleteSingleProduct);

export default router;
