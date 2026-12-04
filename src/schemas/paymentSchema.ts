import { z } from "zod";

export const createPaymentSchema = z.object({
  body: z.object({
    order_id: z.string().uuid("ID do pedido inválido"),
  }),
})

export const verifyPaymentSchema = z.object({
  body: z.object({
    payment_id: z.string().uuid("ID do pedido inválido"),
  }),
});