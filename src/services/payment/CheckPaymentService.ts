import { prisma } from "../../config/prisma/prisma.js";
import { getPix } from "../../providers/juntos-se-faz/juntosSeFaz.js"

interface CheckPaymentServiceInterface {
  payment_id: string;
  user_id: string;
}

export default class CheckPaymentService {
  async execute({ payment_id, user_id }: CheckPaymentServiceInterface) {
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

    if (!payment.externalId) {
      throw new Error("Pagamento ainda não possui ID externo")
    }

    const pix = await getPix(payment.externalId, payment.order.id)

    return {
      payment,
      gateway: pix,
    }
  }
}