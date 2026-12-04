import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { createOrderSchema, orderIdSchema } from "../schemas/orderSchema.js"

import CreateOrderController from "../controllers/order/CreateOrderController.js"
import ShowOrderController from "../controllers/order/ShowOrderController.js"
import ListOrderController from "../controllers/order/ListOrderController.js"

const orderRouter = Router()

/**
 * @swagger
 * /orders/:
 *   get:
 *     summary: Lista os pedidos do usuário autenticado
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pedidos retornada com sucesso
 *       401:
 *         description: Token ausente ou inválido
 */
orderRouter.get(
  "/",
  validateAuth,
  new ListOrderController().handle
)
/**
 * @swagger
 * /orders/{order_id}/:
 *   get:
 *     summary: Busca um pedido pelo ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: order_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID do pedido
 *     responses:
 *       200:
 *         description: Pedido encontrado
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Pedido não encontrado
 */
orderRouter.get(
  "/:order_id",
  validateSchema(orderIdSchema),
  validateAuth,
  new ShowOrderController().handle
)
/**
 * @swagger
 * /orders/:
 *   post:
 *     summary: Cria um novo pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *             properties:
 *               items:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   required:
 *                     - product_id
 *                     - quantity
 *                   properties:
 *                     product_id:
 *                       type: string
 *                       format: uuid
 *                       example: "550e8400-e29b-41d4-a716-446655440000"
 *                     quantity:
 *                       type: integer
 *                       minimum: 1
 *                       example: 2
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso
 *       400:
 *         description: Dados inválidos ou produto indisponível
 *       401:
 *         description: Token ausente ou inválido
 */
orderRouter.post(
  "/",
  validateAuth,
  validateSchema(createOrderSchema),
  new CreateOrderController().handle
)

export default orderRouter