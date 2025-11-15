const express = require("express");
const router = express.Router();
const Subscription = require("../models/Subscription");
const TiffinCenter = require("../models/TiffinCenter");
const razorpay = require("../config/razorpay");
const { authenticate, authorizeRole } = require("../middleware/auth");
 
router.post("/create-order", authenticate, async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,  
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    console.error("❌ Error creating Razorpay order:", err);
    res.status(500).send("Server error while creating order");
  }
});


 
router.post("/confirm", authenticate, async (req, res) => {
  try {
    const { tiffinId, plan, paymentId } = req.body;

    const subscription = new Subscription({
      user: req.user._id,
      tiffinCenter: tiffinId,
      plan,
      paymentId,
      status: "paid",
    });

    await subscription.save();
    res.status(201).json({ msg: "✅ Subscription successful", subscription });
  } catch (err) {
    console.error("❌ Error saving subscription:", err);
    res.status(500).send("Server error while confirming subscription");
  }
});


 
router.get("/my", authenticate, authorizeRole("customer"), async (req, res) => {
  try {
    const subs = await Subscription.find({ user: req.user._id })
      .populate("tiffinCenter", "name location ownerName")
      .lean();

    res.json(subs);
  } catch (err) {
    console.error("❌ Error fetching customer subscriptions:", err);
    res.status(500).send("Server error");
  }
});

 
router.get(
  "/tiffin/:id",
  authenticate,
  authorizeRole("admin"),
  async (req, res) => {
    try {
      const subs = await Subscription.find({ tiffinCenter: req.params.id })
        .populate("user", "name email")
        .lean();

      res.json(subs);
    } catch (err) {
      console.error("❌ Error fetching tiffin subscribers:", err);
      res.status(500).send("Server error");
    }
  }
);

 
router.get(
  "/all-admin",
  authenticate,
  authorizeRole("admin"),
  async (req, res) => {
    try {
      
      const tiffins = await TiffinCenter.find({ owner: req.user._id }).select("_id");

      
      const subs = await Subscription.find({
        tiffinCenter: { $in: tiffins.map((t) => t._id) },
      })
        .populate("user", "name email")
        .populate("tiffinCenter", "name location ownerName")
        .lean();

      
      const totalRevenue = subs.reduce(
        (sum, sub) => sum + (sub.plan?.price || 0),
        0
      );

      res.json({ subs, totalRevenue });
    } catch (err) {
      console.error("❌ Error fetching admin subscriptions:", err);
      res.status(500).send("Server error");
    }
  }
);


 
router.get(
  "/admin/users",
  authenticate,
  authorizeRole("admin"),
  async (req, res) => {
    try {
      const tiffins = await TiffinCenter.find({ owner: req.user._id }).select("_id");

      const subs = await Subscription.find({
        tiffinCenter: { $in: tiffins.map((t) => t._id) },
      })
        .populate("user", "name email")
        .populate("tiffinCenter", "name")
        .lean();

      let totalRevenue = 0;
      const formatted = subs.map((sub) => {
        totalRevenue += sub.plan?.price || 0;
        return {
          user: sub.user,
          tiffin: sub.tiffinCenter?.name || "N/A",
          plan: sub.plan,
        };
      });

      res.json({ users: formatted, totalRevenue });
    } catch (err) {
      console.error("❌ Error fetching admin users:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);



module.exports = router;
