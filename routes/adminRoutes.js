import express from "express";
import {
  adminLogin,
  approveCommentById,
  deleteCommentById,
  getAllBlogsAdmin,
  getAllComments,
  getDashboard,
} from "../controllers/adminController.js";
import {
  addBlog,
  deleteBlog,
  togglePublish,
} from "../controllers/blogController.js";
import multer from "multer";
import auth from "../middleware/auth.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage: storage });

router.post("/login", adminLogin);
router.post("/postblog", upload.single("image"), auth, addBlog);
router.get("/comments", auth, getAllComments);
router.get("/blogs", auth, getAllBlogsAdmin);
router.post("/delete-comment", auth, deleteCommentById);
router.post("/toggle-publish", auth, togglePublish);
router.delete("/deleteblog", auth, deleteBlog);
router.post("/approve-comment", auth, approveCommentById);
router.get("/dashboard", auth, getDashboard);

export default router;
