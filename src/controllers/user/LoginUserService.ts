import { Request, Response } from "express";
import LoginUserService from "../../services/user/LoginUserService.js";

export default class LoginUserController {
  async handle(request: Request, response: Response) {
    const { email, password } = request.body;

    const loginUserService = new LoginUserService();

    const user = await loginUserService.execute({
      email,
      password,
    });

    return response.status(200).json(user);
  }
}