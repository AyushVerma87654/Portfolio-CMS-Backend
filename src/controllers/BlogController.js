import { BlogModel } from "../models/BlogModel.js";

export const getBlogs = async (_, res) => {
  try {
    const blogs = await BlogModel.getAll();
    res.json({ responseDetails: { blogs } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    const blog = await BlogModel.create(req.body.blog);
    res.status(201).json({ responseDetails: { blog } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const blog = await BlogModel.update(req.params.id, req.body);
    res.json({ responseDetails: { blog } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const blog = await BlogModel.delete(req.params.id);
    res.json({
      responseDetails: { message: "Blog deleted successfully", id: blog.id },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
