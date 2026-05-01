import { Router } from "express";
import { db } from "../data.js";

export const catalogRouter = Router();

catalogRouter.get("/products", (_req, res) => {
  const { q = "", category, sort = "newest" } = _req.query;
  const query = String(q).toLowerCase();
  let products = db.products
    .map((p) => ({
      ...p,
      stock: db.stock[p.id] || 0,
      rating: averageRating(p.id)
    }))
    .filter((p) => {
      if (category && p.category !== category) return false;
      if (!query) return true;
      return [p.title, p.description, p.brand, p.category].join(" ").toLowerCase().includes(query);
    });

  if (sort === "price_asc") products = products.sort((a, b) => a.sellingPrice - b.sellingPrice);
  if (sort === "price_desc") products = products.sort((a, b) => b.sellingPrice - a.sellingPrice);
  if (sort === "rating_desc") products = products.sort((a, b) => b.rating - a.rating);

  return res.json(products);
});

catalogRouter.get("/featured", (_req, res) => {
  const featured = db.featuredProductIds
    .map((id) => db.products.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => ({ ...p, stock: db.stock[p.id] || 0, rating: averageRating(p.id) }));
  return res.json(featured);
});

catalogRouter.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = db.products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  return res.json({
    ...product,
    stock: db.stock[id] || 0,
    rating: averageRating(id),
    reviews: db.reviews[id] || []
  });
});

catalogRouter.post("/products", (req, res) => {
  const title = String(req.body.title || "").trim();
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }
  const id = db.products.length + 1;
  const product = {
    id,
    title,
    description: req.body.description || "",
    mrp: Number(req.body.mrp || 0),
    sellingPrice: Number(req.body.sellingPrice || 0),
    category: req.body.category || "General",
    brand: req.body.brand || "Abhinav Traders",
    imageUrl: req.body.imageUrl || "",
    createdAt: new Date().toISOString()
  };
  db.products.push(product);
  db.stock[id] = Number(req.body.stock || 0);
  return res.status(201).json({ ...product, stock: db.stock[id] });
});

catalogRouter.patch("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = db.products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const title = req.body.title !== undefined ? String(req.body.title).trim() : product.title;
  if (!title) return res.status(400).json({ message: "Title is required" });

  product.title = title;
  product.category = req.body.category !== undefined ? String(req.body.category || "").trim() || "General" : product.category;
  product.imageUrl = req.body.imageUrl !== undefined ? String(req.body.imageUrl || "").trim() : product.imageUrl;
  product.brand = req.body.brand !== undefined ? String(req.body.brand || "").trim() || "Abhinav Traders" : product.brand;
  if (req.body.sellingPrice !== undefined) {
    const sellingPrice = Number(req.body.sellingPrice);
    if (Number.isNaN(sellingPrice) || sellingPrice < 0) {
      return res.status(400).json({ message: "Selling price must be a valid positive number" });
    }
    product.sellingPrice = sellingPrice;
  }

  return res.json({ ...product, stock: db.stock[id] || 0 });
});

catalogRouter.post("/featured/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!db.products.find((p) => p.id === id)) return res.status(404).json({ message: "Product not found" });
  if (!db.featuredProductIds.includes(id)) db.featuredProductIds.push(id);
  return res.status(201).json({ featuredProductIds: db.featuredProductIds });
});

catalogRouter.delete("/featured/:id", (req, res) => {
  const id = Number(req.params.id);
  db.featuredProductIds = db.featuredProductIds.filter((pid) => pid !== id);
  return res.status(204).send();
});

function averageRating(productId) {
  const ratings = (db.reviews[productId] || []).map((r) => r.rating);
  if (!ratings.length) return 0;
  return Number((ratings.reduce((sum, n) => sum + n, 0) / ratings.length).toFixed(1));
}
