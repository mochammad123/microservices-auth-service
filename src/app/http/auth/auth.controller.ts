import { NextFunction, Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.request";
import AuthRepository from "./auth.repository";
import { generateToken } from "../../../libs/helpers/jwt.helper";
import bcrypt from "bcryptjs";

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = registerSchema.parse(req.body);
    const repository = new AuthRepository();

    // check if username already exists
    const existingUser = await repository.findByUsername(data.username);
    if (existingUser) {
      return res.status(400).json({
        error: "Username sudah ada, silahkan gunakan username lain",
      });
    }

    // create user
    const user = await repository.create(data);

    res.status(201).json({
      message: "User berhasil terdaftar",
      data: {
        user: {
          id: user.id,
          username: user.username,
          name: user.name,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = loginSchema.parse(req.body);
    const repository = new AuthRepository();

    // check if user exists
    const user = await repository.findByUsernameForLogin(data.username);
    if (!user) {
      return res.status(401).json({
        error: "Username atau password salah",
      });
    }

    // check if password is correct
    const isPasswordCorrect = await repository.comparePassword(
      data.password,
      user.password,
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({
        error: "Username atau password salah",
      });
    }

    // generate token
    const token = generateToken({
      userId: user.id,
      username: user.username,
    });

    res.json({
      message: "Login berhasil",
      data: {
        user: {
          id: user.id,
          username: user.username,
          name: user.name,
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

export default {
  register,
  login,
};
