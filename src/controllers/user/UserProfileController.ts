import { Request, Response } from "express";
import UserProfileService from "../../services/user/UserProfileService.js";

export default class UserProfileController {
  async handle(request: Request, response: Response) {
    const userProfileService = new UserProfileService();

    const user = await userProfileService.execute({
      user_id: request.user_id,
    });

    return response.status(200).json(user);
  }
}