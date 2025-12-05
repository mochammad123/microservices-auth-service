import { Router } from "express";
import productController from "./product.controller";
import { authMiddleware } from "../../../libs/middlewares/auth.middleware";

const router: Router = Router();

// Public routes
router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);

// Private routes
router.post("/", authMiddleware, productController.createProduct);
router.put("/:id", authMiddleware, productController.updateProduct);
router.delete("/:id", authMiddleware, productController.deleteProduct);

export default router;
