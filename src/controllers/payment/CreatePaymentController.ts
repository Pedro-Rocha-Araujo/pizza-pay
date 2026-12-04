import { Request, Response } from "express";
import CreatePaymentService from "../../services/payment/CreatePaymentService.js";

export default class CreatePaymentController {
  async handle(request: Request, response: Response) {
    const { order_id } = request.body;

    const createPaymentService = new CreatePaymentService();

    const payment = await createPaymentService.execute({
      order_id: order_id,
      user_id: request.user_id,
    });

    return response.status(201).json(payment);
  }
}