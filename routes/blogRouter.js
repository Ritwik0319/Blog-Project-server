import express from "express";
import {
  addComment,
  generateContent,
  getAllBlogs,
  getBlogById,
  getBlogComments,
} from "../controllers/blogController.js";
import multer from "multer";
import auth from "../middleware/auth.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "fileUploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage: storage });

router.get("/getblogs", getAllBlogs);
router.get("/getblog/:blogId", getBlogById);
router.post("/add-comment", addComment);
router.post("/comments", getBlogComments);
router.post("/generate", auth, generateContent);

export default router;
