import mongoose from "mongoose";
import express from "express";
import { Todo } from "./models/todo.model.js";

await mongoose.connect("mongodb://localhost:27017/todo");
const app = express();
const port = 5000;

app.get("/", (req, res) => {
  const todo = new Todo({ user: "abuzar", title: "eat apple" });
  todo.save();
  res.status(200).json({ message: "welcome to home" });
});

app.listen(port, () => {
  console.log(`server is running at port ${port}`);
});
