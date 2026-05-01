import { Router } from "express";
import { db } from "../data.js";

export const wishlistRouter = Router();

wishlistRouter.get("/:customerId", (req, res) => {
  const customerId = req.params.customerId;
  const ids = db.wishlists[customerId] || [];
  const products = ids
    .map((id) => db.products.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => ({ ...p, stock: db.stock[p.id] || 0 }));
  return res.json(products);
});

wishlistRouter.post("/:customerId/:productId", (req, res) => {
  const customerId = req.params.customerId;
  const productId = Number(req.params.productId);
  if (!db.wishlists[customerId]) db.wishlists[customerId] = [];
  if (!db.wishlists[customerId].includes(productId)) db.wishlists[customerId].push(productId);
  return res.status(201).json({ customerId, productIds: db.wishlists[customerId] });
});

wishlistRouter.delete("/:customerId/:productId", (req, res) => {
  const customerId = req.params.customerId;
  const productId = Number(req.params.productId);
  db.wishlists[customerId] = (db.wishlists[customerId] || []).filter((id) => id !== productId);
  return res.status(204).send();
});
