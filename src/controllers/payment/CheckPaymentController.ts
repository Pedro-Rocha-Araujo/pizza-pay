import { Request, Response } from "express";
import CheckPaymentService from "../../services/payment/CheckPaymentService.js";

export default class CheckPaymentController {
  async handle(request: Request, response: Response) {
    const { payment_id } = request.params

    const checkPaymentService = new CheckPaymentService();

    const result = await checkPaymentService.execute({
      payment_id: String(payment_id),
      user_id: request.user_id,
    });

    return response.status(200).json(result);
  }
}