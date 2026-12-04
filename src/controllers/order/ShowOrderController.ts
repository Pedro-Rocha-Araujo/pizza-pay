import { Request, Response } from "express";
import ShowOrderService from "../../services/order/ShowOrderService.js";

export default class ShowOrderController {
  async handle(request: Request, response: Response) {
    const { order_id } = request.params

    const showOrderService = new ShowOrderService()

    const order = await showOrderService.execute({
      order_id: String(order_id),
      user_id: request.user_id,
    });

    return response.status(200).json(order)
  }
}