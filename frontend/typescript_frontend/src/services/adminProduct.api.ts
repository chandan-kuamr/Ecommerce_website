import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9353/api/adminProduct"
});

// GET ALL PRODUCTS
export const fetchAllProducts = () => {
  return API.get("/fetchAllProducts");
};

// CREATE PRODUCT (FormData for image)
export const createProduct = (data: FormData) => {
  return API.post("/createProduct", data);
};

// GET SINGLE PRODUCT
export const getSingleProduct = (id: string) => {
  return API.get(`/getSingleProduct/${id}`);
};

// UPDATE PRODUCT (FormData for image)
export const editProduct = (id: string, data: FormData) => {
  return API.put(`/editSingleProduct/${id}`, data);
};

// DELETE PRODUCT
export const deleteProduct = (id: string) => {
  return API.delete(`/deleteSingleProduct/${id}`);
};
