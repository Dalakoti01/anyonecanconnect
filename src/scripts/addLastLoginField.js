import dbConnect from "../lib/dbConnect.js";
import User from "../models/userModels.js";

async function addLastLoginField() {
  try {
    await dbConnect();

    const result = await User.updateMany(
      { lastLogin: { $exists: false } }, // only old documents
      { $set: { lastLogin: new Date() } } // set current date
    );

    console.log("✅ Migration completed");
    console.log("🧾 Modified documents:", result.modifiedCount);

    process.exit(0);
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

addLastLoginField();
