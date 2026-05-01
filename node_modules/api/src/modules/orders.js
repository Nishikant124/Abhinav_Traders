import { Router } from "express";
import { db } from "../data.js";

export const ordersRouter = Router();

ordersRouter.get("/", (_req, res) => res.json(db.orders));

ordersRouter.post("/checkout/:customerId", (req, res) => {
  const customerId = req.params.customerId;
  const items = db.carts[customerId] || [];
  if (!items.length) return res.status(400).json({ message: "Cart is empty" });

  for (const item of items) {
    if ((db.stock[item.productId] || 0) < item.quantity) {
      return res.status(400).json({ message: `Insufficient stock for product ${item.productId}` });
    }
  }

  for (const item of items) db.stock[item.productId] -= item.quantity;

  const couponCode = req.body.couponCode;
  const matchedCoupon = couponCode ? db.coupons.find((c) => c.code === couponCode) : null;
  const subTotal = items.reduce((sum, item) => {
    const product = db.products.find((p) => p.id === item.productId);
    return sum + (product?.sellingPrice || 0) * item.quantity;
  }, 0);
  const discount = matchedCoupon ? Math.round((subTotal * matchedCoupon.discountPercent) / 100) : 0;

  const order = {
    id: db.orders.length + 1,
    customerId,
    items,
    shippingAddress: req.body.shippingAddress || "India",
    status: "PLACED",
    paymentStatus: "PENDING",
    couponCode: matchedCoupon?.code || null,
    subTotal,
    discount,
    total: subTotal - discount,
    createdAt: new Date().toISOString()
  };
  db.orders.push(order);
  db.carts[customerId] = [];
  return res.status(201).json(order);
});
