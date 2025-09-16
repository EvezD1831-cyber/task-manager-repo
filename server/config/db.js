//MongoDB connection
import mongoose from "mongoose";

const connectDB = async () => {
try {
    console.log("⏳ Trying to connect to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected!");
} catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
}
};

export default connectDB;
