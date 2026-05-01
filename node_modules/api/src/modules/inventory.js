import { Router } from "express";
import { db } from "../data.js";

export const inventoryRouter = Router();

inventoryRouter.patch("/:productId", (req, res) => {
  const productId = Number(req.params.productId);
  if (!db.products.find((p) => p.id === productId)) {
    return res.status(404).json({ message: "Product not found" });
  }
  const delta = Number(req.body.delta || 0);
  db.stock[productId] = Math.max((db.stock[productId] || 0) + delta, 0);
  return res.json({ productId, stock: db.stock[productId] });
});

inventoryRouter.get("/low-stock", (_req, res) => {
  const threshold = 5;
  const lowStock = db.products
    .map((p) => ({ id: p.id, title: p.title, stock: db.stock[p.id] || 0 }))
    .filter((p) => p.stock <= threshold);
  return res.json(lowStock);
});
