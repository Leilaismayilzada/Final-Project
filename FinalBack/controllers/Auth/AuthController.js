// controllers/Auth/AuthController.js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../Schema/AuthSchema/user.js");
const mongoose = require("mongoose");
const JWT_SECRET = process.env.JWT_SECRET || "sjakajlisajsaljsahsg";

// Get all users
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

// Get a user by ID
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

// controllers/Auth/AuthController.js (dəyişdirilmiş RegisterController)
const RegisterController = async (req, res) => {
  try {
    const { name, password, email, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "Email already exists", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const profileImage = req.file
      ? `/uploads/profileImages/${req.file.filename}`
      : "";

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      profileImage,
    });
    await newUser.save();

    res.status(201).json({
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        profileImage: newUser.profileImage,
      },
      message: "User registered successfully",
      success: true,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error while registering user", success: false });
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

    // ✅ Token yaradılır
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // ❌ Cookie yoxdur — sadəcə cavabda qaytarılır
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

// const getProfileController = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const user = await User.findById(userId).select('-password');
//     if (!user) {
//       return res.status(404).json({ message: 'User not found' });
//     }

//     res.status(200).json({ user });
//   } catch (err) {
//     console.error('Profile error:', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };
module.exports = {
  getAuthController,
  RegisterController,
  getAuthByIdController,
  AuthLoginController,
  AuthLogoutController,
  // getProfileController
};
