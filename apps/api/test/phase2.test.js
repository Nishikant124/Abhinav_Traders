import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

const app = createApp();

test("wishlist, reviews, and coupon flows", async () => {
  const product = await request(app).post("/catalog/products").send({
    title: "Smart Mixer Grinder",
    sellingPrice: 3500,
    category: "Electronics",
    stock: 7
  });
  assert.equal(product.status, 201);

  const wishlistAdd = await request(app).post(`/wishlist/2/${product.body.id}`);
  assert.equal(wishlistAdd.status, 201);

  const review = await request(app).post(`/reviews/${product.body.id}`).send({
    customerName: "Ankit",
    rating: 4,
    comment: "Useful and value for money"
  });
  assert.equal(review.status, 201);

  const coupons = await request(app).get("/promotions/coupons");
  assert.equal(coupons.status, 200);
  assert.equal(Array.isArray(coupons.body), true);

  const applyCoupon = await request(app).post("/promotions/apply-coupon").send({
    code: "WELCOME10",
    amount: 1000
  });
  assert.equal(applyCoupon.status, 200);
  assert.equal(applyCoupon.body.payable, 900);
});
