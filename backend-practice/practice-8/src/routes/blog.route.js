import express from "express";
import {
  createBlog,
  updateBlog,
  readBlog,
  deleteBlog,
} from "../controller/blog.controller.js";

const router = express.Router();

router.post("/", createBlog);
router.get("/:id", readBlog);
router.put("/:id", updateBlog);
router.delete("/:id", deleteBlog);

export default router;
