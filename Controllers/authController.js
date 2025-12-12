import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const showLogin = (req, res) => {
  res.render("login");
};

export const showRegister = (req, res) => {
  res.render("register");
};

export const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;

  if (!email || !password) return res.send("All fields are required");

  const existing = await User.findOne({ email });
  if (existing) return res.send("User already exists");

  const hashed = await bcrypt.hash(password, 10);

  await User.create({ email, password: hashed });

  res.redirect('/auth/login');
  } catch (error) {
    console.log(error)
    return res.send(error.message);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

  if (!email || !password) return res.send("All fields are required");

  const user = await User.findOne({ email });
  if (!user) return res.send("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send("Invalid password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.cookie("token", token, { httpOnly: true });
  res.redirect("/job/apply");
  } catch (error) {
    console.log(error)
    return res.send(error.message);
  }
};
