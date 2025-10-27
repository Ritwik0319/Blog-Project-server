import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_DB_URI}`, {
      dbName: `${process.env.DB_NAME}`,
    });
    console.log(`Connected to ${process.env.DB_NAME} database`);
  } catch (error) {
    console.log("error connecting to database", error.message);
  }
};

export default connectDb;
