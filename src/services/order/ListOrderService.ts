import { prisma } from "../../config/prisma/prisma.js";

interface ListOrderServiceInterface {
  user_id: string;
}

export default class ListOrderService {
  async execute({ user_id }: ListOrderServiceInterface) {
    const orders = await prisma.order.findMany({
      where: {
        userId: user_id,
      },
      include: {
        items: true,
        payments: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return orders
  }
}