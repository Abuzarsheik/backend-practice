import express from "express";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import blogRoutes from "./routes/blog.route.js";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
await connectDB();

app.use("/blogs", blogRoutes);

app.listen(PORT, () => {
  console.log(`server is running at ${PORT}`);
});
