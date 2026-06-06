import { Router, Response } from "express";
import { Wishlist } from "../models/Wishlist";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

// GET /api/wishlist
router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const items = await Wishlist.find({ user_id: req.user!.id }).lean();
  res.json(items.map((i) => i.product_id));
});

// POST /api/wishlist/:productId  (toggle)
router.post("/:productId", requireAuth, async (req: AuthRequest, res: Response) => {
  const { user_id } = { user_id: req.user!.id };
  const { productId } = req.params;

  const existing = await Wishlist.findOne({ user_id, product_id: productId });
  if (existing) {
    await existing.deleteOne();
    return res.json({ wishlisted: false });
  }
  await Wishlist.create({ user_id, product_id: productId });
  res.json({ wishlisted: true });
});

// DELETE /api/wishlist/:productId
router.delete("/:productId", requireAuth, async (req: AuthRequest, res: Response) => {
  await Wishlist.findOneAndDelete({ user_id: req.user!.id, product_id: req.params.productId });
  res.json({ message: "Removed from wishlist" });
});

export default router;
