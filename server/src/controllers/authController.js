import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { z } from "zod";

const registerSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.string().email(),
  password: z.string().min(6).max(128)
});

const loginSchema = z.object({
  emailOrUsername: z.string(),
  password: z.string().min(6).max(128)
});

function signAndSetCookie(res, userId) {
  const token = jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });
  const secure = String(process.env.COOKIE_SECURE).toLowerCase() === "true";
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
}

export async function register(req, res, next) {
  try {
    const { username, email, password } = registerSchema.parse(req.body);
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(409).json({ message: "User with that email or username already exists" });
    }
    const user = new User({ username, email });
    await user.setPassword(password);
    await user.save();
    signAndSetCookie(res, user._id);
    res.status(201).json({ user: { id: user._id, username, email, role: user.role } });
  } catch (err) {
    err.status = err.status || 400;
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { emailOrUsername, password } = loginSchema.parse(req.body);
    const user = await User.findOne({
      $or: [{ email: emailOrUsername.toLowerCase() }, { username: emailOrUsername }]
    });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    signAndSetCookie(res, user._id);
    res.json({ user: { id: user._id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    err.status = err.status || 400;
    next(err);
  }
}

export async function logout(_req, res) {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
  res.json({ message: "Logged out" });
}

export async function me(req, res) {
  const u = req.user;
  res.json({ user: { id: u._id, username: u.username, email: u.email, role: u.role } });
}
