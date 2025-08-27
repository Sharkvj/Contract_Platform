import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { findUserByEmail } from "../models/userModel.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await findUserByEmail(email);
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    // create token
    const payload = { id: user.id, role: user.role, name: user.name };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "8h" });
    return res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
