import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import { User } from "../models/User";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

function signToken(payload: object) {
  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: "7d" });
}

// POST /api/auth/signup
router.post("/signup", async (req: Request, res: Response) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name)
    return res.status(400).json({ error: "email, password and name are required" });

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ error: "An account with this email already exists." });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ _id: randomUUID(), email, name, password: hashed });

  const token = signToken({ id: user._id, email: user.email, name: user.name, role: (user as any).role ?? "user" });
  res.status(201).json({ token, user: { id: user._id, email: user.email, name: user.name, role: (user as any).role ?? "user", created_at: (user as any).created_at } });
});

// POST /api/auth/signin
router.post("/signin", async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email and password are required" });

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(401).json({ error: "Invalid email or password." });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Invalid email or password." });

  const token = signToken({ id: user._id, email: user.email, name: user.name, role: (user as any).role ?? "user" });
  res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: (user as any).role ?? "user", created_at: (user as any).created_at } });
});

// GET /api/auth/me
router.get("/me", requireAuth, async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user!.id).select("-password");
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ id: user._id, email: user.email, name: user.name, role: (user as any).role ?? "user", created_at: (user as any).created_at });
});

// POST /api/auth/reset-password  (simulated — just checks email exists)
router.post("/reset-password", async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });
  if (!user) return res.status(404).json({ error: "No account found with this email." });
  // In production: send reset email here
  res.json({ message: "Password reset link sent." });
});

// POST /api/auth/update-password
router.post("/update-password", requireAuth, async (req: AuthRequest, res: Response) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: "password is required" });
  const hashed = await bcrypt.hash(password, 10);
  await User.findByIdAndUpdate(req.user!.id, { password: hashed });
  res.json({ message: "Password updated." });
});

// PATCH /api/auth/role/:userId  (admin only)
router.patch("/role/:userId", requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const { role } = req.body;
  if (!role || !["user", "admin"].includes(role))
    return res.status(400).json({ error: "role must be 'user' or 'admin'" });
  const user = await User.findByIdAndUpdate(req.params.userId, { role }, { new: true }).select("-password");
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ id: user._id, email: user.email, name: user.name, role: (user as any).role });
});

export default router;
