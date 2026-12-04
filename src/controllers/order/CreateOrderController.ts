import { Request, Response } from "express";
import CreateOrderService from "../../services/order/CreateOrderService.js";

export default class CreateOrderController {
  async handle(request: Request, response: Response) {
    const { items } = request.body

    const createOrderService = new CreateOrderService()

    const order = await createOrderService.execute({
      user_id: request.user_id,
      items,
    });

    return response.status(201).json(order)
  }
}