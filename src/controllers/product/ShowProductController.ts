import { Request, Response } from "express"
import ShowProductService from "../../services/product/ShowProductServer.js"

export default class ShowProductController {
  async handle(request: Request, response: Response) {
    const { product_id } = request.params

    const showProductService = new ShowProductService()

    const product = await showProductService.execute({ product_id: String(product_id) })

    return response.status(200).json(product)
  }
}