import { Router } from "express";
import { db } from "../data.js";

export const authRouter = Router();

authRouter.post("/login", (req, res) => {
  const { email, password, role } = req.body;
  const user = db.users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  if (role && user.role !== role) {
    return res.status(403).json({ message: `This account is not allowed for ${role} login` });
  }
  return res.json({ token: `demo-token-${user.id}`, user: { id: user.id, role: user.role, email: user.email } });
});
