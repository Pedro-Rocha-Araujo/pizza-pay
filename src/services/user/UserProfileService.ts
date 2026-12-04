import { prisma } from "../../config/prisma/prisma.js";

interface UserProfileServiceInterface {
  user_id: string;
}

export default class UserProfileService {
  async execute({ user_id }: UserProfileServiceInterface) {
    const user = await prisma.user.findUnique({
      where: {
        id: user_id,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    return user;
  }
}