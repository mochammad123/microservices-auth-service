import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

export interface JWTPayload {
  userId: number;
  username: string;
}

export const generateToken = (payload: JWTPayload) => {
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  };
  return jwt.sign(payload, env.JWT_SECRET as Secret, options);
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET) as JWTPayload;
};
