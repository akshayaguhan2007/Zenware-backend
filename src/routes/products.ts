import { Router, Request, Response } from "express";
import { randomUUID } from "crypto";
import { Product } from "../models/Product";
import { requireAuth, requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

// GET /api/products
router.get("/", async (req: Request, res: Response) => {
  const includeInactive = req.query.all === "true";
  const filter = includeInactive ? {} : { active: true };
  const products = await Product.find(filter).lean();
  res.json(products.map((p) => ({ ...p, id: p._id })));
});

// GET /api/products/:id
router.get("/:id", async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id).lean();
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json({ ...product, id: product._id });
});

// POST /api/products  (admin)
router.post("/", requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const { name, description, price, cat, img, sizes, stock, active } = req.body;
  if (!name || !description || !price || !cat || !img || !sizes)
    return res.status(400).json({ error: "Missing required fields" });

  const product = await Product.create({ _id: randomUUID(), name, description, price, cat, img, sizes, stock, active });
  res.status(201).json({ ...product.toObject(), id: product._id });
});

// PUT /api/products/:id  (admin)
router.put("/:id", requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json({ ...product, id: product._id });
});

// DELETE /api/products/:id  (admin)
router.delete("/:id", requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

export default router;
