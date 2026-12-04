
import { Request, Response } from "express";
import SimulatePaymentApprovalService from "../../services/payment/FinishPaymentService.js"

export default class FinishPaymentController {
  async handle(request: Request, response: Response) {
    const { payment_id } = request.params;

    const simulatePaymentApprovalService =
      new SimulatePaymentApprovalService();

    const payment = await simulatePaymentApprovalService.execute({
      payment_id: String(payment_id),
      user_id: request.user_id,
    });

    return response.status(200).json(payment);
  }
}
