import { Router } from "express";
import { db } from "../data.js";

export const paymentsRouter = Router();

paymentsRouter.post("/confirm/:orderId", (req, res) => {
  const orderId = Number(req.params.orderId);
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });
  order.paymentStatus = "SUCCESS";
  order.paymentGateway = req.body.gateway || "razorpay";
  order.paymentReference = req.body.reference || `pay_${Date.now()}`;
  return res.json(order);
});

paymentsRouter.post("/webhook/razorpay", (req, res) => {
  return res.status(202).json({ received: true, provider: "razorpay", payload: req.body });
});
