import  express from "express";
import cors from "cors";
import connectTodb from "./connectTodb";
import userRoutes from "./routes/user.routes";
import adminRoutes from "./routes/admin.routes";
import productRoutes from "./routes/adminProduct.routes";
import path from "path";
const app = express();

// middleware
app.use(cors());
app.use(express.json());


// connect database
connectTodb();


// user routes ,  set the base path
app.use("/api/users", userRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/adminProduct", productRoutes);


// app.use("/upload", express.static(path.join(__dirname, "../upload")));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));



// start server
app.listen(9353, () => {
  console.log(" Server Started on port 9353");
});
