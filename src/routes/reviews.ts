import { Router, Request, Response } from "express";
import { randomUUID } from "crypto";
import { Review } from "../models/Review";
import { requireAuth, requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

// GET /api/reviews/:productId
router.get("/:productId", async (req: Request, res: Response) => {
  const reviews = await Review.find({ product_id: req.params.productId }).sort({ created_at: -1 }).lean();
  const avg = reviews.length
    ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10
    : 0;
  res.json({ reviews: reviews.map((r) => ({ ...r, id: r._id })), avg, count: reviews.length });
});

// POST /api/reviews/:productId
router.post("/:productId", requireAuth, async (req: AuthRequest, res: Response) => {
  const { rating, title, body } = req.body;
  if (!rating || !title || !body)
    return res.status(400).json({ error: "rating, title and body are required" });

  const existing = await Review.findOne({ product_id: req.params.productId, user_id: req.user!.id });
  if (existing) return res.status(409).json({ error: "You have already reviewed this product." });

  const review = await Review.create({
    _id: randomUUID(),
    product_id: req.params.productId,
    user_id: req.user!.id,
    user_name: req.user!.name,
    rating,
    title,
    body,
  });
  res.status(201).json({ ...review.toObject(), id: review._id });
});

// DELETE /api/reviews/:id  (admin or own review)
router.delete("/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ error: "Review not found" });

  const isAdmin = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim()).includes(req.user!.email);
  if (review.user_id !== req.user!.id && !isAdmin)
    return res.status(403).json({ error: "Forbidden" });

  await review.deleteOne();
  res.json({ message: "Review deleted" });
});

export default router;
