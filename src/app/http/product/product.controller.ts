/// <reference path="./product.d.ts" />

import { NextFunction, Request, Response } from "express";
import ProductRepository from "./product.repository";
import { error } from "console";
import { createProductSchema, updateProductSchema } from "./product.request";

const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repository = new ProductRepository();
    const products = await repository.getAll();

    res.json({
      message: "Success",
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const productId = parseInt(id);

    if (isNaN(productId)) {
      return res.status(400).json({
        error: "ID tersebut tidak valid",
      });
    }

    const repository = new ProductRepository();
    const product = await repository.findById(productId);

    if (!product) {
      return res.status(404).json({
        error: "Product tidak ditemukan",
      });
    }

    res.json({
      message: "Success",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    const data = createProductSchema.parse(req.body);
    const repository = new ProductRepository();

    const product = await repository.create({
      ...data,
      userId: req.user.userId as number,
    });

    res.status(201).json({
      message: "Product berhasil dibuat",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    if (!req.user) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    const productId = parseInt(id);
    if (isNaN(productId)) {
      return res.status(400).json({
        error: "ID tersebut tidak valid",
      });
    }

    const data = updateProductSchema.parse(req.body);
    const repository = new ProductRepository();

    const product = await repository.update(productId, data);

    if (!product) {
      return res.status(404).json({
        error: "Product tidak ditemukan",
      });
    }

    res.json({
      message: "Product berhasil diupdate",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    const { id } = req.params;
    const productId = parseInt(id);
    if (isNaN(productId)) {
      return res.status(400).json({
        error: "ID tersebut tidak valid",
      });
    }

    const repository = new ProductRepository();
    const deleted = await repository.delete(productId);

    if (!deleted) {
      return res.status(404).json({
        error: "Product tidak ditemukan",
      });
    }

    res.json({
      message: "Product berhasil dihapus",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
