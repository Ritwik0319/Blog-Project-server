import jwt from "jsonwebtoken";
import blogModel from "../model/blogModel.js";
import commentModel from "../model/commentsModel.js";
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({
        sucess: false,
        message: "Required fields are missing",
      });
    }
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.json({ success: false, message: "Invalid Credentials" });
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET_KEY);

    return res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

export const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await blogModel.find({}).sort({ createdAt: -1 });
    return res.json({ success: true, blogs });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

export const getAllComments = async (req, res) => {
  try {
    const comments = await commentModel
      .find({})
      .populate("blog")
      .sort({ createdAt: -1 });
    return res.json({ success: true, comments });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

export const getDashboard = async (req, res) => {
  try {
    const recentBlogs = await blogModel
      .find({})
      .sort({ createdAt: -1 })
      .limit(5);
    const blogs = await blogModel.countDocuments();
    const comments = await commentModel.countDocuments();
    const drafts = await blogModel.countDocuments({ isPublished: false });

    const dashboardData = { recentBlogs, blogs, comments, drafts };

    return res.json({ success: true, dashboardData });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

export const deleteCommentById = async (req, res) => {
  try {
    const { id } = req.body;
    await commentModel.findByIdAndDelete(id);
    res.json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

export const approveCommentById = async (req, res) => {
  try {
    const { id } = req.body;
    await commentModel.findByIdAndUpdate(id, { isApproved: true });
    res.json({ success: true, message: "Comment approved successfully" });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};
