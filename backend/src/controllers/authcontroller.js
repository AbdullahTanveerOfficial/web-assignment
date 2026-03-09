const User = require("../models/User");
const hashPassword = require("../utils/hashPassword");
const generateToken = require("../utils/generateToken");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {

  const { username, email, password } = req.body;

  const hashed = await hashPassword(password);

  const user = await User.create({
    username,
    email,
    password: hashed
  });

  res.json({
    token: generateToken(user._id)
  });

};

exports.login = async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && await bcrypt.compare(password, user.password)) {

    res.json({
      token: generateToken(user._id)
    });

  } else {

    res.status(401).json({
      message: "Invalid credentials"
    });

  }

};