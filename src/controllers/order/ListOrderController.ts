import { Request, Response } from "express"
import ListOrderService from "../../services/order/ListOrderService.js"

export default class ListOrderController {
  async handle(request: Request, response: Response) {
    const listOrderService = new ListOrderService

    const orders = await listOrderService.execute({
      user_id: request.user_id,
    })

    return response.status(200).json(orders)
  }
}