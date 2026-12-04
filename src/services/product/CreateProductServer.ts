import { prisma } from "../../config/prisma/prisma.js";

interface CreateProductServiceInterface {
  name: string;
  price: number;
}

export default class CreateProductService {
  async execute({ name, price }: CreateProductServiceInterface) {
    try {
      const product = await prisma.product.create({
        data: {
          name,
          price,
        },
      });
  
      return product;

    } catch(error) {
      throw new Error("Erro ao cadastrar o produto")
    }
  }
}