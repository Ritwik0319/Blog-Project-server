import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDb from "./config/db.js";
import adminRouter from "./routes/adminRoutes.js";
import blogRouter from "./routes/blogRouter.js";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDb();

app.get("/", (req, res) => {
  return res
    .status(200)
    .json({ success: true, message: "server is running helthy" });
});

app.use("/api/admin", adminRouter);
app.use("/api/blog",blogRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`server is running at port ${PORT}`));
