import { prisma } from "../../config/prisma/prisma.js";

interface ShowOrderServiceInterface {
  order_id: string;
  user_id: string;
}

export default class ShowOrderService {
  async execute({ order_id, user_id }: ShowOrderServiceInterface) {
    const order = await prisma.order.findFirst({
      where: {
        id: order_id,
        userId: user_id,
      },
      include: {
        items: true,
        payments: true,
      },
    });

    if (!order) {
      throw new Error("Pedido não encontrado")
    }

    return order;
  }
}