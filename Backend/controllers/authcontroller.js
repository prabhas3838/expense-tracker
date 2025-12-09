const user = require("../models/user");
const jwt = require("jsonwebtoken");

const generatetoken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

exports.registereduser = async (req, res) => {
  const { fullname, email, password, proileimageurl } = req.body || {};

  if (!fullname || !email || !password) {
    return res.status(400).json("allfileds are required");
  }

  try {
    const existing = await user.findOne({ email });
    if (existing) {
      return res.status(400).json("email already exists");
    }

    const User = await user.create({
      fullname,
      email,
      password,
      profileimageurl: proileimageurl || null,
    });

    return res.status(201).json({
      id: User._id,
      User,
      token: generatetoken(User._id),
    });
  } catch (error) {
    return res
      .status(501)
      .json({ message: "error registering user", error: error.message });
  }
};

exports.loginuser = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json("allfileds are required");
  }

  try {
    // 1. Find user by email
    const User = await user.findOne({ email });
    if (!User) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 2. Compare password using your schema method "comparepassword"
    const isMatch = await User.comparepassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 3. If ok, send token + user
    return res.status(200).json({
      id: User._id,
      User,
      token: generatetoken(User._id),
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error logging in user", error: err.message });
  }
};

exports.getuserinfo = async (req, res) => {
    try {
      // req.user.id should be set by your protect middleware
      const currentUser = await user.findById(req.user.id).select("-password");
  
      if (!currentUser) {
        return res.status(404).json({ message: "User not found" });
      }
  
      return res.status(200).json(currentUser);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error getting user info", error: error.message });
    }
  };
  
