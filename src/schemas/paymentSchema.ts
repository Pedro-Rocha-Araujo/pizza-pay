import { z } from "zod";

export const createPaymentSchema = z.object({
  body: z.object({
    order_id: z.string().uuid("ID do pedido inválido"),
  }),
});