import { Router, Response } from "express";
import { Order } from "../models/Order";
import { User } from "../models/User";
import { Contact } from "../models/Contact";
import { Product } from "../models/Product";
import { requireAuth, requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

// GET /api/admin/stats
router.get("/stats", requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
  const [orders, products, users, unreadMessages] = await Promise.all([
    Order.find().lean(),
    Product.countDocuments(),
    User.countDocuments(),
    Contact.countDocuments({ read: false }),
  ]);

  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  res.json({
    revenue,
    totalOrders: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    confirmed: orders.filter((o) => o.status === "confirmed").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
    products,
    customers: new Set(orders.map((o) => o.user_id)).size,
    totalUsers: users,
    unreadMessages,
  });
});

// GET /api/admin/customers
router.get("/customers", requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
  const orders = await Order.find().lean();

  const map = new Map<string, {
    user_id: string; email: string; name: string; phone: string;
    orders: number; total: number; last: string;
  }>();

  for (const o of orders) {
    const createdAt = String(o.created_at);
    const c = map.get(o.user_id) ?? {
      user_id: o.user_id, email: o.user_email, name: o.full_name,
      phone: o.phone, orders: 0, total: 0, last: createdAt,
    };
    c.orders += 1;
    c.total += o.total;
    if (createdAt > c.last) c.last = createdAt;
    map.set(o.user_id, c);
  }

  res.json(Array.from(map.values()).sort((a, b) => b.total - a.total));
});

export default router;
