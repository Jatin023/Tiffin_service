const express = require("express");
const router = express.Router();
const TiffinCenter = require("../models/TiffinCenter");
const MenuItem = require("../models/MenuItem");
const { authenticate, authorizeRole } = require("../middleware/auth");
 
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "tiffin_menu",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});
const upload = multer({ storage });

 
router.post("/", authenticate, authorizeRole("admin"), async (req, res) => {
  try {
    const data = { ...req.body, owner: req.user._id };
    const tiffin = new TiffinCenter(data);
    await tiffin.save();
    res.status(201).json(tiffin);
  } catch (err) {
    console.error("Error creating tiffin:", err);
    res.status(500).send("Server error");
  }
});

 router.get("/", async (req, res) => {
  try {
    const tiffins = await TiffinCenter.find()
      .populate("owner", "name email")
      .populate("menu")
      .lean();
    res.json(tiffins);
  } catch (err) {
    console.error("Error fetching tiffin centers:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/my", authenticate, authorizeRole("admin"), async (req, res) => {
  try {
    const tiffins = await TiffinCenter.find({ owner: req.user._id })
      .populate("menu")
      .populate("owner", "name email")
      .lean();

    res.json(tiffins);
  } catch (err) {
    console.error("Error fetching user's tiffins:", err);
    res.status(500).json({ message: "Server error" });
  }
});

  router.post(
  "/:id/menu",
  authenticate,
  authorizeRole("admin"),
  upload.single("image"),
  async (req, res) => {
    try {
      const tiffinId = req.params.id;
      const tiffin = await TiffinCenter.findById(tiffinId);
      if (!tiffin) return res.status(404).json({ msg: "Tiffin not found" });
      if (tiffin.owner.toString() !== req.user._id.toString())
        return res.status(403).json({ msg: "Forbidden" });

      const { name, price, description, day, mealType } = req.body;
      if (!name || !price || !day || !mealType)
        return res
          .status(400)
          .json({ msg: "name, price, mealType and day are required" });

      const imageUrl = req.file ? req.file.path : "";

      const menuItem = new MenuItem({
        name,
        mealType,
        price,
        description,
        image: imageUrl,
        day,
        tiffinCenter: tiffin._id,
      });

      const savedMenu = await menuItem.save();
      tiffin.menu.push(savedMenu._id);
      await tiffin.save();

      res
        .status(201)
        .json({ message: "✅ Menu item added successfully!", menu: savedMenu });
    } catch (err) {
      console.error("Error adding menu item:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);

 router.put("/:id", authenticate, authorizeRole("admin"), async (req, res) => {
  try {
    const tiffin = await TiffinCenter.findById(req.params.id);
    if (!tiffin) return res.status(404).json({ msg: "Tiffin not found" });

    if (tiffin.owner.toString() !== req.user._id.toString())
      return res.status(403).json({ msg: "Forbidden" });

    const { name, location, contactNumber, ownerName } = req.body;

    if (name) tiffin.name = name;
    if (location) tiffin.location = location;
    if (contactNumber) tiffin.contactNumber = contactNumber;
    if (ownerName) tiffin.ownerName = ownerName;

    await tiffin.save();
    res.json({ msg: "✅ Tiffin center updated successfully", tiffin });
  } catch (err) {
    console.error("Error updating tiffin center:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

  router.put(
  "/menu/:menuId",
  authenticate,
  authorizeRole("admin"),
  upload.single("image"),
  async (req, res) => {
    try {
      const { menuId } = req.params;
      const menuItem = await MenuItem.findById(menuId);
      if (!menuItem) return res.status(404).json({ msg: "Menu item not found" });

      const tiffin = await TiffinCenter.findById(menuItem.tiffinCenter);
      if (!tiffin || tiffin.owner.toString() !== req.user._id.toString())
        return res.status(403).json({ msg: "Forbidden" });

      const { name, price, description, day, mealType } = req.body;

      if (req.file) menuItem.image = req.file.path;  
      if (name) menuItem.name = name;
      if (price) menuItem.price = price;
      if (description) menuItem.description = description;
      if (day) menuItem.day = day;
      if (mealType) menuItem.mealType = mealType;

      await menuItem.save();

      res.json({ msg: "✅ Menu item updated successfully", menuItem });
    } catch (err) {
      console.error("Error updating menu item:", err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

  router.delete(
  "/menu/:menuId",
  authenticate,
  authorizeRole("admin"),
  async (req, res) => {
    try {
      const { menuId } = req.params;
      const menuItem = await MenuItem.findById(menuId);
      if (!menuItem)
        return res.status(404).json({ msg: "Menu item not found" });

      const tiffin = await TiffinCenter.findById(menuItem.tiffinCenter);
      if (!tiffin || tiffin.owner.toString() !== req.user._id.toString())
        return res.status(403).json({ msg: "Forbidden" });

       tiffin.menu = tiffin.menu.filter(
        (id) => id.toString() !== menuId.toString()
      );
      await tiffin.save();

      await MenuItem.findByIdAndDelete(menuId);
      res.json({ msg: "🗑️ Menu item deleted successfully" });
    } catch (err) {
      console.error("Error deleting menu item:", err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

 router.delete(
  "/:id",
  authenticate,
  authorizeRole("admin"),
  async (req, res) => {
    try {
      const tiffin = await TiffinCenter.findById(req.params.id);
      if (!tiffin) return res.status(404).json({ msg: "Tiffin not found" });

      if (tiffin.owner.toString() !== req.user._id.toString())
        return res.status(403).json({ msg: "Forbidden" });

       await MenuItem.deleteMany({ tiffinCenter: tiffin._id });

      await tiffin.deleteOne();
      res.json({ msg: "🗑️ Tiffin center and its menu deleted successfully" });
    } catch (err) {
      console.error("Error deleting tiffin center:", err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

 
router.put(
  "/:id/priceplans",
  authenticate,
  authorizeRole("admin"),
  async (req, res) => {
    try {
      const { pricePlans } = req.body;
      if (!pricePlans || !Array.isArray(pricePlans))
        return res.status(400).json({ msg: "pricePlans must be an array" });

      const tiffin = await TiffinCenter.findById(req.params.id);
      if (!tiffin) return res.status(404).json({ msg: "Tiffin not found" });
      if (tiffin.owner.toString() !== req.user._id.toString())
        return res.status(403).json({ msg: "Forbidden" });

      tiffin.pricePlans.push(
        ...pricePlans.map((p) => ({
          duration: p.typeName || p.duration,
          frequency: p.frequency,
          price: p.pricePerPlate || p.price,
          weekdays: p.weekdays || [],
        }))
      );

      await tiffin.save();
      res.json(tiffin);
    } catch (err) {
      console.error("Error updating price plans:", err);
      res.status(500).send("Server error");
    }
  }
);

router.get("/:id", async (req, res) => {
  try {
    const tiffin = await TiffinCenter.findById(req.params.id)
      .populate("menu")
      .populate("owner", "name email")
      .lean();

    if (!tiffin) {
      return res.status(404).json({ msg: "Tiffin Center not found" });
    }

    res.json(tiffin);
  } catch (err) {
    console.error("Error fetching tiffin details:", err);
    res.status(500).json({ msg: "Server error" });
  }
});
 
router.get("/:id/today", async (req, res) => {
  try {
    const today = getCurrentWeekday();
    const tiffin = await TiffinCenter.findById(req.params.id)
      .populate({
        path: "menu",
        match: { day: today },
      })
      .populate("owner", "name email")
      .lean();

    if (!tiffin) return res.status(404).json({ msg: "Tiffin not found" });
    res.json({ ...tiffin, today });
  } catch (err) {
    console.error("Error fetching today's menu:", err);
    res.status(500).json({ message: "Server error" });
  }
});

 
function getCurrentWeekday() {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return days[new Date().getDay()];
}

module.exports = router;
