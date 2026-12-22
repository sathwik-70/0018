import "dotenv/config";
import mongoose from "mongoose";

const murl = process.env.MONGOURL;

const dbconnect = async () => {
  if (!murl) {
    console.error("MONGOURL is missing in .env");
    process.exit(1);
  }
  try {
    await mongoose.connect(murl);
    console.log("mongodb connected successfully");
  } catch (error) {
    console.error("error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

export default dbconnect;
