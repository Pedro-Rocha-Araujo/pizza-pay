import { Request, Response } from "express";
import ListProductServer from "../../services/product/ListProductServer.js";

export default class ListProductController {
  async handle(request: Request, response: Response) {
    const disabled = request.query.disabled === "true";
    console.log(disabled)
    const listProductService = new ListProductServer

    const products = await listProductService.execute({ disabled });

    return response.status(200).json(products);
  }
}