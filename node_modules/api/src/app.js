import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { authRouter } from "./modules/auth.js";
import { catalogRouter } from "./modules/catalog.js";
import { inventoryRouter } from "./modules/inventory.js";
import { cartRouter } from "./modules/cart.js";
import { ordersRouter } from "./modules/orders.js";
import { paymentsRouter } from "./modules/payments.js";
import { wishlistRouter } from "./modules/wishlist.js";
import { reviewsRouter } from "./modules/reviews.js";
import { promotionsRouter } from "./modules/promotions.js";

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 120
    })
  );
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ ok: true, service: "api" }));
  app.use("/auth", authRouter);
  app.use("/catalog", catalogRouter);
  app.use("/inventory", inventoryRouter);
  app.use("/cart", cartRouter);
  app.use("/orders", ordersRouter);
  app.use("/payments", paymentsRouter);
  app.use("/wishlist", wishlistRouter);
  app.use("/reviews", reviewsRouter);
  app.use("/promotions", promotionsRouter);

  return app;
}
