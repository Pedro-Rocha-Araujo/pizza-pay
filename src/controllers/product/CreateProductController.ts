import { Request, Response } from "express";
import CreateProductService from "../../services/product/CreateProductServer.js";

export default class CreateProductController {
  async handle(request: Request, response: Response) {
    const { name, price } = request.body;

    const createProductService = new CreateProductService();

    const product = await createProductService.execute({
      name,
      price,
    });

    return response.status(201).json(product);
  }
}