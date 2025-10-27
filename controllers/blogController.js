import mongoose from "mongoose";
import blogModel from "../model/blogModel.js";
import uploadFiles from "../config/cloudinary.js";
import fs from "fs";
import commentModel from "../model/commentsModel.js";
import main from "../config/gemini.js";

export const addBlog = async (req, res) => {
  try {
    // Check if image is provided
    if (!req.file) {
      return res.json({ success: false, message: "Image file is required" });
    }

    // Upload image to Cloudinary
    const cloudinaryURL = await uploadFiles(req.file.path);

    fs.unlinkSync(req.file.path);

    const { title, subTitle, description, category, isPublished } = req.body;

    // Check all required fields
    if (!title || !subTitle || !description || !category || !isPublished) {
      return res.json({
        success: false,
        message: "Required fields are missing",
      });
    }

    // Create new blog document
    const newBlog = await blogModel.create({
      title,
      subTitle,
      description,
      category,
      isPublished,
      image: cloudinaryURL.url,
    });

    return res.json({
      success: true,
      message: "Blog created successfully",
      newBlog,
    });
  } catch (error) {
    console.error("Error while adding blog:", error);
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await blogModel.find({ isPublished: true });
    return res.json({ success: true, blogs });
  } catch (error) {
    console.error("Error while adding blog:", error);
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.json({
        success: false,
        message: "Invalid blog ID format",
      });
    }

    // Find blog by ID
    const blog = await blogModel.findById(blogId);

    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }

    // Return blog data
    return res.json({
      success: true,
      message: "Blog fetched successfully",
      blog,
    });
  } catch (error) {
    console.error("Error while fetching blog:", error);
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    // Safely destructure blog id
    const { id } = req.body || {};

    // Check if ID is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Blog ID is required",
      });
    }

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID format",
      });
    }

    // Attempt to delete the blog in one go
    const deletedBlog = await blogModel.findByIdAndDelete(id);

    if (!deletedBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Delete all comments associated with this blog (if any)
    await commentModel.deleteMany({ blog: id });

    // Success response
    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      deletedBlog,
    });
  } catch (error) {
    console.error("Error while deleting blog:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const togglePublish = async (req, res) => {
  try {
    const { id } = req.body;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.json({
        success: false,
        message: "Invalid blog ID format",
      });
    }

    const blog = await blogModel.findById(id);
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }

    //making is pblished true if false and wise versa
    blog.isPublished = !blog.isPublished;

    await blog.save();

    return res.json({ success: true, message: "blog status updated" });
  } catch (error) {
    console.error("Error while fetching blog:", error);
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const addComment = async (req, res) => {
  try {
    const { blog, name, content } = req.body;
    const comment = await commentModel.create({ blog, name, content });

    return res.json({ success: true, message: "Comment added for review" });
  } catch (error) {
    console.error("Error while fetching comments:", error);
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getBlogComments = async (req, res) => {
  try {
    const { blogId } = req.body;
    const comments = await commentModel
      .find({ blog: blogId, isApproved: true })
      .sort({ createdAt: -1 });
    return res.json({ success: true, comments });
  } catch (error) {
    console.error("Error while fetching comments:", error);
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;
    const content = await main(
      prompt +
        "Generate a blog content for this topic in simple text format with headings and bullet points"
    );
    return res.json({ success: true, content });
  } catch (error) {
    return res.json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
