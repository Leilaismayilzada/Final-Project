const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../Schema/AuthSchema/user.js");
const mongoose = require("mongoose");
const JWT_SECRET = process.env.JWT_SECRET || "sjakajlisajsaljsahsg";

const getAuthController = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      data: users,
      message: "Users fetched successfully",
      success: true,
    });
  } catch (err) {
    res.status(500).json({
      data: [],
      message: "Server error while fetching users",
      success: false,
    });
  }
};

const getAuthByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ message: "Invalid user ID format", success: false });
    }
    const userById = await User.findOne({ _id: id }).select("-password");
    if (userById) {
      res.status(200).json({
        data: userById,
        message: "User found successfully",
        success: true,
      });
    } else {
      res.status(404).json({ message: "User not found", success: false });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", success: false });
  }
};

const RegisterController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);
    const photo = req.file ? `/uploads/${req.file.filename}` : "";

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: "client",
      photo,
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        photo: newUser.photo,
        role: newUser.role,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const AuthLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "İstifadəçi tapılmadı" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Şifrə yalnışdır" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        photo: user.photo || null,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ success: false, message: "Server xətası" });
  }
};

const AuthLogoutController = async (req, res) => {
  res.clearCookie("login_jwt_token");
  return res.status(200).json({ message: "Çıxış edildi", success: true });
};

const updateProfileController = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res
        .status(400)
        .json({ message: "Invalid user ID format", success: false });
    }

    const { name, email, password } = req.body;
    if (!name || !email) {
      return res
        .status(400)
        .json({ message: "Ad və Email tələb olunur", success: false });
    }
    const updatedFields = { name, email };

    if (password && password.trim() !== "") {
      const hashed = await bcrypt.hash(password, 10);
      updatedFields.password = hashed;
    }

    if (req.file) {
      updatedFields.photo = `/uploads/${req.file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updatedFields, {
      new: true,
    }).select("-password");

    if (!updatedUser) {
      return res
        .status(404)
        .json({ message: "İstifadəçi tapılmadı", success: false });
    }

    res.status(200).json({ success: true, data: updatedUser });
  } catch (error) {
    console.error("Profil yeniləmə xətası:", error);
    res.status(500).json({ message: "Server xətası", success: false });
  }
};

const getProfileController = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.id;
    const user = await User.findById(userId).select("-__v");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getProfileByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "İstifadəçi tapılmadı" });
    }

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        photo: user.photo,
        password: user.password,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server xətası" });
  }
};

module.exports = {
  getAuthController,
  RegisterController,
  getAuthByIdController,
  AuthLoginController,
  AuthLogoutController,
  updateProfileController,
  getProfileController,
  getProfileByIdController,
};
