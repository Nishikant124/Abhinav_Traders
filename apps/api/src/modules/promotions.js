import { Router } from "express";
import { db } from "../data.js";

export const promotionsRouter = Router();

promotionsRouter.get("/coupons", (_req, res) => {
  return res.json(db.coupons);
});

promotionsRouter.post("/coupons", (req, res) => {
  const code = String(req.body.code || "").trim().toUpperCase();
  const discountPercent = Number(req.body.discountPercent || 0);
  if (!code || discountPercent <= 0) {
    return res.status(400).json({ message: "code and discountPercent are required" });
  }
  if (db.coupons.find((c) => c.code === code)) {
    return res.status(409).json({ message: "Coupon already exists" });
  }
  const coupon = { code, discountPercent };
  db.coupons.push(coupon);
  return res.status(201).json(coupon);
});

promotionsRouter.delete("/coupons/:code", (req, res) => {
  const code = String(req.params.code || "").toUpperCase();
  db.coupons = db.coupons.filter((c) => c.code !== code);
  return res.status(204).send();
});

promotionsRouter.post("/apply-coupon", (req, res) => {
  const { code, amount } = req.body;
  const coupon = db.coupons.find((c) => c.code === code);
  if (!coupon) return res.status(404).json({ valid: false, message: "Invalid coupon" });
  const discount = Math.round((Number(amount || 0) * coupon.discountPercent) / 100);
  return res.json({ valid: true, code, discount, payable: Number(amount || 0) - discount });
});
