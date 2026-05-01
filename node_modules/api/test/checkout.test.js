import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

const app = createApp();

test("catalog -> cart -> checkout -> payment flow", async () => {
  const created = await request(app).post("/catalog/products").send({
    title: "Basmati Rice 1kg",
    sellingPrice: 120,
    stock: 10
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.title, "Basmati Rice 1kg");

  const customerId = "2";
  const cartAdded = await request(app).post(`/cart/${customerId}/items`).send({
    productId: created.body.id,
    quantity: 2
  });
  assert.equal(cartAdded.status, 201);

  const checkout = await request(app).post(`/orders/checkout/${customerId}`).send({
    shippingAddress: "Pune, Maharashtra"
  });
  assert.equal(checkout.status, 201);
  assert.equal(checkout.body.paymentStatus, "PENDING");

  const payment = await request(app).post(`/payments/confirm/${checkout.body.id}`).send({
    gateway: "razorpay"
  });
  assert.equal(payment.status, 200);
  assert.equal(payment.body.paymentStatus, "SUCCESS");
});
