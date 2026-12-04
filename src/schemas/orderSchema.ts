import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({
    items: z.array(
      z.object({
        product_id: z.string().uuid("ID do produto inválido"),
        quantity: z.number().int().positive("Quantidade inválida"),
      })
    ).min(1, "Adicione pelo menos um item ao pedido"),
  }),
})

export const orderIdSchema = z.object({
  params: z.object({
    order_id: z.string().uuid("ID do pedido inválido"),
  }),
});