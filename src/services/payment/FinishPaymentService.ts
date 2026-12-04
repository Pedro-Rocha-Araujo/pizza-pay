
import { prisma } from "../../config/prisma/prisma.js";

interface FinishPaymentServiceProps {
  payment_id: string;
  user_id: string;
}

export default class FinishPaymentService {
  async execute({ payment_id, user_id }: FinishPaymentServiceProps) {
    // Impede o uso dessa simulação em produção.
    if (process.env.NODE_ENV === "production") {
      throw new Error("Simulação disponível apenas em desenvolvimento")
    }

    return await prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findFirst({
        where: {
          id: payment_id,
          order: { userId: user_id },
        },
        include: { order: true },
      })

      if (!payment) {
        throw new Error("Pagamento não encontrado")
      }

      if (payment.status === "APPROVED") {
        return payment
      }

      if (payment.status !== "PENDING") {
        throw new Error("Este pagamento não pode ser aprovado")
      }

      if (payment.order.status === "CANCELLED") {
        throw new Error("Este pedido foi cancelado")
      }

      const approvedPayment = await tx.payment.findFirst({
        where: {
          orderId: payment.orderId,
          status: "APPROVED",
        },
      })

      if (approvedPayment) {
        throw new Error("Este pedido já possui um pagamento aprovado")
      }

      await tx.payment.update({
        where: { id: payment.id },
        data: { status: "APPROVED" },
      })

      await tx.order.update({
        where: { id: payment.orderId },
        data: { status: "PAID" },
      })

      return tx.payment.findUnique({
        where: { id: payment.id },
        include: { order: true },
      })
    })
  }
}
