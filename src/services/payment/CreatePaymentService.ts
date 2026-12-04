import { prisma } from "../../config/prisma/prisma.js"
import { juntosSeFazApi } from "../../providers/juntos-se-faz/juntosSeFaz.js";

interface CreatePaymentServerProps {
  order_id: string;
  user_id: string;
}

interface PixPaymentResponse {
  id: string;
  status: string;
  pix_code: string;
}

export default class CreatePaymentServer {
  async execute({ order_id, user_id }: CreatePaymentServerProps) {
    const order = await prisma.order.findFirst({
      where: {
        id: order_id,
        userId: user_id,
      },
      include: {
        payments: true,
      },
    })
    if (!order) {
      throw new Error("Pedido não encontrado")
    }
    if (order.status === "PAID") {
      throw new Error("Este pedido já foi pago")
    }
    if (order.payments.some((payment) => payment.status === "APPROVED")) {
      throw new Error("Este pedido já possui um pagamento aprovado")
    }

    const payment = await prisma.payment.create({
      data: {
        orderId: order.id,
        amount: order.total,
      },
    })

    try {
      const { data } = await juntosSeFazApi.post<PixPaymentResponse>("/pix", {
        amount: order.total / 100,
        currency: "BRL",
        reference: order.id,
        method: "pix",
      })

      const updatedPayment = await prisma.payment.update({
        where: { id: payment.id },
        data: {
          externalId: data.id,
          pixCode: data.pix_code,
          status: data.status === "approved" ? "APPROVED" : "PENDING",
        },
      })

      if (data.status === "approved") {
        await prisma.order.update({
          where: { id: order.id },
          data: { status: "PAID" },
        });
      }

      return updatedPayment
    } catch (error) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: "FAILED" },
      })

      throw new Error("Erro ao gerar o PIX");
    }
  }
}