import { Request, Response } from "express";
import ShowPaymentService from "../../services/payment/ShowPaymentService.js";

export default class ShowPaymentController {
  async handle(request: Request, response: Response) {
    const { payment_id } = request.params

    const showPaymentService = new ShowPaymentService();

    const payment = await showPaymentService.execute({
      payment_id: String(payment_id),
      user_id: request.user_id,
    });

    return response.status(200).json(payment);
  }
}