import { prisma } from "../../config/prisma/prisma.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";

interface LoginUserServiceInterface {
  email: string;
  password: string;
}

export default class LoginUserService {
  async execute({ email, password }: LoginUserServiceInterface) {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error("E-mail ou senha incorretos");
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!passwordMatch) {
      throw new Error("E-mail ou senha incorretos");
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET não configurada");
    }

    const token = jwt.sign(
      { id: user.id },
      secret,
      { expiresIn: "1d" }
    );

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      token,
    };
  }
}