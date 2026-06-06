import { Router, Response } from "express";
import { Profile } from "../models/Profile";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

// GET /api/profile
router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const profile = await Profile.findOne({ user_id: req.user!.id }).lean();
  res.json(profile ?? {});
});

// PUT /api/profile
router.put("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const { name, handle, bio, city, vibe } = req.body;
  const profile = await Profile.findOneAndUpdate(
    { user_id: req.user!.id },
    { name, handle, bio, city, vibe },
    { new: true, upsert: true }
  ).lean();
  res.json(profile);
});

export default router;
