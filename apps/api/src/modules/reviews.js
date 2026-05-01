import { Router } from "express";
import { db } from "../data.js";

export const reviewsRouter = Router();

reviewsRouter.get("/:productId", (req, res) => {
  const productId = Number(req.params.productId);
  return res.json(db.reviews[productId] || []);
});

reviewsRouter.post("/:productId", (req, res) => {
  const productId = Number(req.params.productId);
  if (!db.products.find((p) => p.id === productId)) {
    return res.status(404).json({ message: "Product not found" });
  }
  const review = {
    id: (db.reviews[productId] || []).length + 1,
    customerName: req.body.customerName || "Customer",
    comment: req.body.comment || "",
    rating: Math.max(1, Math.min(Number(req.body.rating || 5), 5)),
    createdAt: new Date().toISOString()
  };
  if (!db.reviews[productId]) db.reviews[productId] = [];
  db.reviews[productId].push(review);
  return res.status(201).json(review);
});

reviewsRouter.delete("/:productId/:reviewId", (req, res) => {
  const productId = Number(req.params.productId);
  const reviewId = Number(req.params.reviewId);
  db.reviews[productId] = (db.reviews[productId] || []).filter((review) => review.id !== reviewId);
  return res.status(204).send();
});
