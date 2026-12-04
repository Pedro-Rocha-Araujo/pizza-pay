import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { verifyPaymentSchema, createPaymentSchema } from "../schemas/paymentSchema.js"

import CreatePaymentController from "../controllers/payment/CreatePaymentController.js"
import ShowPaymentController from "../controllers/payment/ShowPaymentController.js"
import CheckPaymentController from "../controllers/payment/CheckPaymentController.js"
import FinishPaymentController from "../controllers/payment/FinishPaymentController.js"

const paymentRouter = Router()

/**
 * @swagger
 * /payments/{payment_id}/:
 *   get:
 *     summary: Consulta um pagamento pelo ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: payment_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pagamento encontrado
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Pagamento não encontrado
 */
paymentRouter.get(
  "/:payment_id",
  validateSchema(verifyPaymentSchema),
  validateAuth,
  new ShowPaymentController().handle
)
/**
 * @swagger
 * /payments/{payment_id}/check/:
 *   get:
 *     summary: Consulta o status do pagamento no gateway
 *     description: Consulta os dados simulados retornados pelo gateway. Não confirma a aprovação real do pagamento.
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: payment_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Dados do pagamento e resposta do gateway
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Pagamento não encontrado
 */
paymentRouter.get(
  "/:payment_id/check",
  validateAuth,
  validateSchema(verifyPaymentSchema),
  new CheckPaymentController().handle
)
/**
 * @swagger
 * /payments/:
 *   post:
 *     summary: Gera um pagamento PIX para um pedido
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: string
 *                 format: uuid
 *                 example: "550e8400-e29b-41d4-a716-446655440000"
 *     responses:
 *       201:
 *         description: Pagamento PIX criado
 *       400:
 *         description: Pedido inválido ou já pago
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Pedido não encontrado
 */
paymentRouter.post(
  "/",
  validateSchema(createPaymentSchema),
  validateAuth,
  new CreatePaymentController().handle
)
/**
 * @swagger
 * /payments/{payment_id}/finish:
 *   patch:
 *     summary: Simula a aprovação de um pagamento
 *     description: Atualiza o pagamento para APPROVED e o pedido para PAID. Recurso exclusivo para desenvolvimento e demonstração.
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: payment_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pagamento aprovado
 *       400:
 *         description: Pagamento não pode ser finalizado
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Pagamento não encontrado
 */
paymentRouter.patch(
  "/:payment_id/finish",
  validateAuth,
  validateSchema(verifyPaymentSchema),
  new FinishPaymentController().handle
)

export default paymentRouter