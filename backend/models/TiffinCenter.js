const mongoose = require("mongoose");

const tiffinCenterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, default: "" },
    contactNumber: { type: String, default: "" },
    ownerName: { type: String, default: "" },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    menu: [{ type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" }],
    pricePlans: [
      {
        duration: String,
        frequency: String,
        price: Number,
        weekdays: [String],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("TiffinCenter", tiffinCenterSchema);
