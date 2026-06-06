import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db";
import { errorHandler, notFound } from "./middleware/errorHandler";

import authRoutes     from "./routes/auth";
import productRoutes  from "./routes/products";
import orderRoutes    from "./routes/orders";
import reviewRoutes   from "./routes/reviews";
import wishlistRoutes from "./routes/wishlist";
import contactRoutes  from "./routes/contact";
import profileRoutes  from "./routes/profile";
import adminRoutes    from "./routes/admin";

const app = express();

app.use(cors({
  origin: [
    process.env.CLIENT_URL ?? "",
    "https://zen-wear.netlify.app",
    "http://localhost:5173",
  ],
  credentials: true,
}));
app.use(express.json());

app.use("/api/auth",     authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders",   orderRoutes);
app.use("/api/reviews",  reviewRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/contact",  contactRoutes);
app.use("/api/profile",  profileRoutes);
app.use("/api/admin",    adminRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT ?? 3001;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)))
  .catch((err) => { console.error("DB connection failed", err); process.exit(1); });
