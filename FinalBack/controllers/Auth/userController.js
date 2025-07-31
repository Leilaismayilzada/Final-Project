const User = require("../../Schema/AuthSchema/user");
const bcrypt = require("bcrypt");
const path = require("path");
const fs = require("fs");

const updateProfile = async (req, res) => {
  try {
    const { name, password } = req.body;
    const userId = req.user.id;

    const updateData = {};
    if (name) updateData.name = name;
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      updateData.password = hashed;
    }

    if (req.file) {
      const filePath = `/uploads/${req.file.filename}`;
      updateData.photo = filePath;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    }).select("-password");

    res.json({ success: true, data: updatedUser });
  } catch (err) {
    res.status(500).json({ success: false, message: "Profil yenilənmədi" });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "İstifadəçi tapılmadı" });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    console.error("getMe error:", err);
    res.status(500).json({ success: false, message: "Server xətası" });
  }
};

module.exports = {
  updateProfile,
  getMe,
};
