const User = require("../models/User");

exports.getProfile = async (req, res) => {

  const user = await User.findById(req.user._id);

  res.json(user);

};

exports.updateProfile = async (req, res) => {

  const user = await User.findById(req.user._id);

  user.username = req.body.username || user.username;

  await user.save();

  res.json(user);

};