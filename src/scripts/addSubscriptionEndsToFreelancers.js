import dbConnect from "../lib/dbConnect.js";
import User from "../models/userModels.js";

async function addSubscriptionEndsToFreelancers() {
  try {
    await dbConnect();

    const result = await User.updateMany(
      { 
        role: "freelancer",
        subscriptionEnds: { $exists: false } // only old docs
      },
      { 
        $set: { subscriptionEnds: null }
      }
    );

    console.log("✅ Migration completed");
    console.log("🧾 Modified documents:", result.modifiedCount);

    process.exit(0);
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

addSubscriptionEndsToFreelancers();
