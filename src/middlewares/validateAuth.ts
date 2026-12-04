import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface TokenPayload {
  id: string;
}

export default function validateAuth(request: Request, response: Response, next: NextFunction) {
  const authHeader = request.headers.authorization

  if (!authHeader) {
    return response.status(401).json({ message: "Token não informado ou inválido" })
  }

  const [, token] = authHeader.split(" ");

  if (!token) {
    return response.status(401).json({ message: "Token não informado ou inválido" })
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("Segredo não encontrado");
  }

  try {
    const decoded = jwt.verify(token, secret) as TokenPayload;

    request.user_id = decoded.id;

    return next();
  } catch {
    return response.status(401).json({
      error: "Token inválido ou expirado",
    });
  }
}