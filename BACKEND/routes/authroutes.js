import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import Student from "../models/student.js";
import { verifyAdmin, verifyToken } from "../middleware/authmiddleware.js";

dotenv.config();

const router = express.Router();

/**
 * Admin login (returns adminToken)
 * Uses ADMIN_USERNAME & ADMIN_PASSWORD from .env
 */
router.post("/admin/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Missing credentials" });

  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    const token = jwt.sign({ username, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "8h" });
    return res.json({ token });
  } else {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }
});
router.get("/admin/dashboard", verifyToken, verifyAdmin, (req, res) => {
  res.json({ message: "Welcome to Admin Dashboard", user: req.user });
});

/**
 * Student login
 */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Missing credentials" });

  const student = await Student.findOne({ username });
  if (!student) return res.status(404).json({ message: "Student not found" });

  const match = await bcrypt.compare(password, student.passwordHash);
  if (!match) return res.status(401).json({ message: "Invalid username or password" });

  const token = jwt.sign({ id: student._id, role: "student", username: student.username }, process.env.JWT_SECRET, { expiresIn: "8h" });
  res.json({ token });
});

/**
 * Register student (admin or unauthenticated)
 * Backend auto-generates username and password.
 * Returns username & plain password once (admin should copy it).
 */
router.post("/register", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Provide student full name" });

    // generate username: name + random 3-digit
    const base = name.trim().toLowerCase().replace(/\s+/g, "");
    let username;
    let exists;
    do {
      username = base + Math.floor(100 + Math.random() * 900);
      exists = await Student.findOne({ username });
    } while (exists);

    // generate password
    const password = Math.random().toString(36).slice(-8);
    const passwordHash = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      fullName: name,
      username,
      passwordHash
    });

    await newStudent.save();

    // Return the plain password ONCE (admin must copy it)
    res.status(201).json({ username, password, message: "Student registered" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
