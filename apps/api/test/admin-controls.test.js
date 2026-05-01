import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

const app = createApp();

test("admin controls for coupon, featured products and review moderation", async () => {
  const product = await request(app).post("/catalog/products").send({
    title: "Air Fryer",
    sellingPrice: 4999,
    stock: 5
  });
  assert.equal(product.status, 201);

  const addCoupon = await request(app).post("/promotions/coupons").send({
    code: "NEW20",
    discountPercent: 20
  });
  assert.equal(addCoupon.status, 201);

  const addFeatured = await request(app).post(`/catalog/featured/${product.body.id}`);
  assert.equal(addFeatured.status, 201);

  const addReview = await request(app).post(`/reviews/${product.body.id}`).send({
    rating: 5,
    comment: "Excellent"
  });
  assert.equal(addReview.status, 201);

  const deleteReview = await request(app).delete(`/reviews/${product.body.id}/${addReview.body.id}`);
  assert.equal(deleteReview.status, 204);
});
