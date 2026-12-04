import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { createOrderSchema } from "../schemas/orderSchema.js"

import CreateOrderController from "../controllers/order/CreateOrderController.js"

const orderRouter = Router()

orderRouter.post(
  "/",
  validateAuth,
  validateSchema(createOrderSchema),
  new CreateOrderController().handle
)

export default orderRouter