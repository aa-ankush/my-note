import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
       console.log("Connecting to MongoDB...");
       const conn = await mongoose.connect(process.env.MONGO_URL, {
           serverSelectionTimeoutMS: 10000,
       });
       console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(`MongoDB connection error: ${error.message}`);
        process.exit(1);
    }
}

export default connectDB;
