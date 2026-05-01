import { Router } from "express";
import { db } from "../data.js";

export const cartRouter = Router();

cartRouter.get("/:customerId", (req, res) => {
  return res.json(db.carts[req.params.customerId] || []);
});

cartRouter.post("/:customerId/items", (req, res) => {
  const customerId = req.params.customerId;
  const item = { productId: Number(req.body.productId), quantity: Number(req.body.quantity || 1) };
  if (!db.carts[customerId]) db.carts[customerId] = [];
  db.carts[customerId].push(item);
  return res.status(201).json(db.carts[customerId]);
});

cartRouter.delete("/:customerId", (req, res) => {
  db.carts[req.params.customerId] = [];
  return res.status(204).send();
});
