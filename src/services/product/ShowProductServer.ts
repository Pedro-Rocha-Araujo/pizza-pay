import { prisma } from "../../config/prisma/prisma.js"

interface ShowProductServiceInterface {
  product_id: string;
}

export default class ShowProductService {
  async execute({ product_id }: ShowProductServiceInterface) {
    const product = await prisma.product.findUnique({
      where: { 
        id: product_id 
      },
    })

    if (!product) {
      throw new Error("Produto não encontrado")
    }

    return product
  }
}