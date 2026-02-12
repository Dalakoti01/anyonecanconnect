import dbConnect from "../lib/dbConnect.js";
import User from "../models/userModels.js";

async function addIsBlockedField() {
  try {
    await dbConnect();

    const result = await User.updateMany(
      { isBlocked: { $exists: false } }, // only old docs
      { $set: { isBlocked: false } }
    );

    console.log("✅ Migration completed");
    console.log("🧾 Modified documents:", result.modifiedCount);

    process.exit(0);
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

addIsBlockedField();
