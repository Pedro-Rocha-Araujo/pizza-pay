import { prisma } from "../../config/prisma/prisma.js"

interface CreateOrderServiceInterface {
  user_id: string;
  items: {
    product_id: string;
    quantity: number;
  }[]
}

export default class CreateOrderService {
  async execute({ user_id, items }: CreateOrderServiceInterface) {
    const products = await prisma.product.findMany({
      where: {
        id: { in: items.map((item) => item.product_id) },
        disabled: false,
      },
    });

    if (products.length !== new Set(items.map((item) => item.product_id)).size) {
      throw new Error("Produtos não encontrados ou indisponíveis")
    }

    const orderItems = items.map((item) => {
      const product = products.find((product) => product.id === item.product_id)!

      return {
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        unitPrice: product.price,
      };
    });

    const total = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );

    const order = await prisma.order.create({
      data: {
        userId: user_id,
        total,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: true,
      },
    });

    return order
  }
}