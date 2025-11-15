const express = require("express");
const router = express.Router();
const MenuItem = require("../models/MenuItem");
const TiffinCenter = require("../models/TiffinCenter");
const upload = require("../middleware/upload");

 
router.post("/:tiffinId", upload.single("image"), async (req, res) => {
  try {
    const { name, mealType, price, day, description } = req.body;  // FIXED NAMES
    const tiffinId = req.params.tiffinId;
 
    const tiffin = await TiffinCenter.findById(tiffinId);
    if (!tiffin) {
      return res.status(404).json({ success: false, message: "Tiffin Center not found" });
    }

    
    const newMenu = new MenuItem({
      tiffinCenter: tiffinId,
      name,
      mealType,
      price,
      day,                           
      image: req.file?.path || "",
    });

    await newMenu.save();
 
    tiffin.menu.push(newMenu._id);
    await tiffin.save();

    res.status(201).json({
      success: true,
      message: "Menu added successfully",
      menu: newMenu,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});


module.exports = router;
