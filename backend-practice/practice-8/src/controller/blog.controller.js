import Blog from "../models/blog.model.js";

export const createBlog = async (req, res) => {
  try {
    const { title, content, author, status, publishedDate, tags } = req.body;
    if (
      !title ||
      !content ||
      !author ||
      status === undefined ||
      !publishedDate
    ) {
      return res.status(400).json({ message: "Incomplete data" });
    }
    const newBlog = new Blog({
      title,
      content,
      author,
      status,
      publishedDate,
      tags,
    });
    const savedBlog = await newBlog.save();
    res.status(201).json(savedBlog);
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(500).json({ message: "server error" });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
    if (!deletedBlog) {
      return res.status(404).json({ message: "Blog does not exist" });
    }
    res.status(200).json({ message: "Blog Deleted" });
  } catch (error) {
    console.error("Unable to delete blog:", error);
    res.status(500).json({ message: "server error" });
  }
};

export const readBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.status(200).json(blog);
  } catch (error) {
    console.error("Blog does not exist:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { title, content, author, status, tags } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "blog not found" });
    }

    if (title) blog.title = title;
    if (content) blog.content = content;
    if (author) blog.author = author;
    if (status !== undefined) blog.status = status;
    if (tags) blog.tags = tags;

    const updatedBlog = await blog.save();
    res.status(200).json(updatedBlog);
  } catch (error) {
    console.error("Blog not found:", error);
    res.status(500).json({ message: "server error" });
  }
};
