import mongoose, { Schema } from "mongoose";

const subscriptionRevenueSchema = new Schema(
  {
    freelancerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    subscriptionType: {
      type: String,
      enum: ["Basic", "Standard", "Premium"],
      required: true,
    },

    billingCycle: {
      type: String,
      enum: ["monthly", "halfYearly", "yearly"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "INR",
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Completed", "Failed"],
      default: "Pending",
    },

    razorpay_order_id: {
      type: String,
      required: true,
    },

    razorpay_payment_id: {
      type: String,
      default: null,
    },

    razorpay_signature: {
      type: String,
      default: null,
    },

    subscriptionStart: {
      type: Date,
      default: null,
    },

    subscriptionEnds: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const SubscriptionRevenue =
  mongoose.models.SubscriptionRevenue ||
  mongoose.model("SubscriptionRevenue", subscriptionRevenueSchema);

export default SubscriptionRevenue;
