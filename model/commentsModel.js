import mongoose from "mongoose";

const commentScema = new mongoose.Schema(
  {
    blog: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Blogs",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    isApproved: {
      type: Boolean,
      default: false, 
    },
  },
  { timestamps: true }
);

const commentModel = mongoose.model("Comments", commentScema);
export default commentModel;
