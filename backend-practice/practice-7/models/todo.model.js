import mongoose, { model, Schema } from "mongoose";

const todoSchema = new Schema({
  user: String,
  title: {
    type: String,
    required: true,
  },
});

export const Todo = model("Todo", todoSchema);

