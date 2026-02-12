import mongoose from "mongoose";
import "dotenv/config"; // 👈 THIS IS THE KEY LINE


const connection = {};


async function dbConnect() {
  // reuse existing connection (important for Next.js hot reload)
  if (connection.isConnected) {
    console.log("Already connected to the database");
    return;
  }

  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    console.log("Connecting to the database...", process.env.MONGO_URI);

    const db = await mongoose.connect(process.env.MONGO_URI);

    connection.isConnected = db.connections[0].readyState;

    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

export default dbConnect;
