import { Router } from "express";
import authRoutes from "../http/auth/auth.routes";
import productRoutes from "../http/product/product.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/products", productRoutes);

export default router;
