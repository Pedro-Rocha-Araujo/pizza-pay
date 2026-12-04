import { prisma } from "../../config/prisma/prisma.js"

interface ShowPaymentServiceProps {
  payment_id: string
  user_id: string
}

export default class ShowPaymentService {
  async execute({ payment_id, user_id }: ShowPaymentServiceProps) {
    const payment = await prisma.payment.findFirst({
      where: {
        id: payment_id,
        order: {
          userId: user_id,
        },
      },
      include: {
        order: true,
      },
    })

    if (!payment) {
      throw new Error("Pagamento não encontrado")
    }

    return payment
  }
}