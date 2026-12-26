const express = require("express");
const profileRouters = express.Router();
const { userAuth } = require("../middlewares/userAuth.js");

// ========== Profile view ===================
profileRouters.get("/user/profile/view", userAuth, async (req, res) => {
  try {
    const { password, ...safeUser } = req.user.toObject();
    res.send(safeUser);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

// =========== Profile update =================
profileRouters.patch("/user/profile/update", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const allowedFields = ["firstName", "lastName", "age", "gender", "photoUrl", "skills","about"];

    // allow only these fields
    const isAllowed = Object.keys(req.body).every((field) =>
      allowedFields.includes(field)
    );

    if (!isAllowed) {
      return res.status(400).json({ message: "You cannot update these fields" });
    }

    // keep only the fields that have a value
    const updates = Object.entries(req.body).filter(
      ([, value]) => value !== null && (Array.isArray(value) || String(value).trim() !== "")
    );

    if (updates.length === 0) {
      return res.status(400).json({ message: "Please provide fields to update" });
    }

    updates.forEach(([field, value]) => {
      user[field] = value;
    });

    await user.save();

    const { password, ...safeUser } = user.toObject();

    res.status(200).json({
      message: "Profile updated successfully",
      user: safeUser,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = { profileRouters };