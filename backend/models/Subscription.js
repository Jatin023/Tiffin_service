const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tiffinCenter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TiffinCenter",
      required: true,
    },
    plan: {
      duration: String,
      frequency: String,
      price: Number,
    },
    paymentId: String, 
    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "paid",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subscription", subscriptionSchema);
