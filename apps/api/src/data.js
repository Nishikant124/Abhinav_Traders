export const db = {
  users: [
    { id: 1, role: "admin", email: "owner@shop.local", password: "owner123" },
    { id: 2, role: "customer", email: "customer@shop.local", password: "customer123" }
  ],
  products: [],
  stock: {},
  carts: {},
  orders: [],
  coupons: [{ code: "WELCOME10", discountPercent: 10 }],
  reviews: {},
  wishlists: {},
  featuredProductIds: []
};
