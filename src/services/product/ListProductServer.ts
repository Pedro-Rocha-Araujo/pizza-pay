import { prisma } from "../../config/prisma/prisma.js"

interface ListProductServerProps {
  disabled: boolean
}

export default class ListProductServer {
  async execute({ disabled }: ListProductServerProps) {
    try {
      const products = await prisma.product.findMany({
        where: {
          disabled: disabled
        }
      })

      return products
    } catch(error) {
      throw new Error("Erro ao buscar os produtos")
    }
  }
}