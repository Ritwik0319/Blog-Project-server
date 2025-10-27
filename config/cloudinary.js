import { v2 as cloudinary } from "cloudinary";

// Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDNARY_NAME,
  api_key: process.env.CLOUDNARY_API_KEY,
  api_secret: process.env.CLOUDNARY_SECRET_KEY,
});

const uploadFiles = async (filePath) => {
  const data = await cloudinary.uploader.upload(filePath, {
    folder: "Blogsite",
  });
  return data;
};

export default uploadFiles;
