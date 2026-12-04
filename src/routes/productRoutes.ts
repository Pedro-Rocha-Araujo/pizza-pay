import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { createProductSchema, productIdSchema } from "../schemas/productSchema.js"

import ListProductController from "../controllers/product/ListProductController.js"
import ShowProductController from "../controllers/product/ShowProductController.js"
import CreateProductController from "../controllers/product/CreateProductController.js"

const productRouter = Router()

/**
 * @swagger
 * /products/:
 *   get:
 *     summary: Lista todos os produtos disponíveis
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de produtos retornada com sucesso
 *       401:
 *         description: Token ausente ou inválido
 */
productRouter.get(
  "/",
  validateAuth,
  new ListProductController().handle
)
/**
 * @swagger
 * /products/{product_id}/:
 *   get:
 *     summary: Busca um produto pelo ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: product_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID do produto
 *     responses:
 *       200:
 *         description: Produto encontrado
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Produto não encontrado
 */
productRouter.get(
  "/:product_id",
  validateSchema(productIdSchema),
  validateAuth,
  new ShowProductController().handle
)
/**
 * @swagger
 * /products/:
 *   post:
 *     summary: Cadastra um novo produto
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizza de Calabresa
 *               price:
 *                 type: integer
 *                 example: 3990
 *                 description: Preço em centavos (R$ 39,90)
 *     responses:
 *       201:
 *         description: Produto cadastrado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Token ausente ou inválido
 */
productRouter.post(
  "/",
  validateAuth,
  validateSchema(createProductSchema),
  new CreateProductController().handle
)

export default productRouter