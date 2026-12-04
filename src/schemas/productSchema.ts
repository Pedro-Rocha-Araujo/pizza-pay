import { z } from "zod";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().trim().min(3, "O nome precisa ter pelo menos 3 caracteres"),
    price: z.number().int().positive("Preço inválido"),
  }),
})

export const productIdSchema = z.object({
  params: z.object({
    product_id: z.string().uuid("ID do produto inválido"),
  }),
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().uuid("ID inválido"),
  }),
  body: z.object({
    name: z.string().trim().min(3, "O nome precisa ter pelo menos 3 caracteres"),
    price: z.number().int().positive(),
    disabled: z.boolean(),
  })
})