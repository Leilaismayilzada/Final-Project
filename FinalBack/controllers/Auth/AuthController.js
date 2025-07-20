const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../Schema/AuthSchema/user.js"); // Corrected import for the user model
const mongoose = require("mongoose");
const JWT_SECRET = process.env.JWT_SECRET || "sjakajlisajsaljsahsg";

// Get all users
const getAuthController = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Fetching users without password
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

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID format",
        success: false,
      });
    }

    const userById = await User.findOne({ _id: id }).select("-password");

    if (userById) {
      res.status(200).json({
        data: userById,
        message: "User found successfully",
        success: true,
      });
    } else {
      res.status(404).json({
        message: "User not found",
        success: false,
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      success: false,
    });
  }
};

// Register new user
const RegisterController = async (req, res) => {
  try {
    const { name, password, email, role } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
        success: false,
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    res.status(201).json({
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      message: "User registered successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while registering user",
      success: false,
    });
  }
};

const AuthLoginController = async (req, res) => {
    try {
      const { email, password } = req.body;
      const loggedInUser = await User.findOne({ email });
  
      if (loggedInUser && bcrypt.compareSync(password, loggedInUser.password)) {
        const token = jwt.sign({ id: loggedInUser._id, role: loggedInUser.role }, JWT_SECRET, {
          expiresIn: "1h",
        });
  
        // Cookie frontend-də istifadə üçün: httponly deyil
        res.cookie("token", token, {
          httpOnly: false,
          secure: false, // Əgər production-da deyilsə
          maxAge: 3600000,
        });
  
        return res.status(200).json({
          message: "Login successful",
          token,
          user: {
            id: loggedInUser._id,
            name: loggedInUser.name,
            email: loggedInUser.email,
            role: loggedInUser.role,
          },
          success: true,
        });
      }
  
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
      });
    } catch (err) {
      res.status(500).json({
        message: "Server error during login",
        success: false,
      });
    }
  };
  

// Logout user
const AuthLogoutController = async (req, res) => {
  res.clearCookie("login_jwt_token");
  return res.status(200).json({
    message: "Logout successful",
    success: true,
  });
};

module.exports = {
  getAuthController,
  RegisterController,
  getAuthByIdController,
  AuthLoginController,
  AuthLogoutController,
};
