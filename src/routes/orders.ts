import { Router, Response } from "express";
import { randomUUID } from "crypto";
import { Order } from "../models/Order";
import { requireAuth, requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

const STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

// POST /api/orders
router.post("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const { items, ...orderData } = req.body;
  if (!items?.length) return res.status(400).json({ error: "items are required" });

  const now = new Date().toISOString();
  const order = await Order.create({
    _id: randomUUID(),
    ...orderData,
    user_id: req.user!.id,
    user_email: req.user!.email,
    status: "pending",
    tracking_history: [{ status: "pending", note: "Order placed successfully.", timestamp: now }],
    order_items: items.map((it: object) => ({ ...it, _id: randomUUID() })),
  });
  res.status(201).json({ ...order.toObject(), id: order._id });
});

// GET /api/orders  (my orders)
router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ user_id: req.user!.id }).sort({ created_at: -1 }).lean();
  res.json(orders.map((o) => ({ ...o, id: o._id })));
});

// GET /api/orders/all  (admin — all orders)
router.get("/all", requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
  const orders = await Order.find().sort({ created_at: -1 }).lean();
  res.json(orders.map((o) => ({ ...o, id: o._id })));
});

// GET /api/orders/:id
router.get("/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const order = await Order.findById(req.params.id).lean();
  if (!order) return res.status(404).json({ error: "Order not found" });

  const isAdmin = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim()).includes(req.user!.email);
  if (order.user_id !== req.user!.id && !isAdmin)
    return res.status(403).json({ error: "Forbidden" });

  res.json({ ...order, id: order._id });
});

// PATCH /api/orders/:id/status  (admin)
router.patch("/:id/status", requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const { status, tracking_note } = req.body;
  if (!status) return res.status(400).json({ error: "status is required" });

  const note = tracking_note?.trim() || STATUS_LABEL[status] || status;
  const event = { status, note, timestamp: new Date().toISOString() };

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status, tracking_note: note, $push: { tracking_history: event } },
    { new: true }
  ).lean();

  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json({ ...order, id: order._id });
});

export default router;
