import { Router, Request, Response } from "express";
import { Contact } from "../models/Contact";
import { requireAuth, requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

// POST /api/contact
router.post("/", async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message)
    return res.status(400).json({ error: "name, email, subject and message are required" });

  await Contact.create({ name, email, subject, message });
  res.status(201).json({ message: "Message received. We'll get back to you within 7 business days." });
});

// GET /api/contact  (admin — view all submissions)
router.get("/", requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
  const submissions = await Contact.find().sort({ created_at: -1 }).lean();
  res.json(submissions);
});

// PATCH /api/contact/:id/read  (admin — mark as read)
router.patch("/:id/read", requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const submission = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true }).lean();
  if (!submission) return res.status(404).json({ error: "Submission not found" });
  res.json(submission);
});

export default router;
