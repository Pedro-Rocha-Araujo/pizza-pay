import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { createOrderSchema, orderIdSchema } from "../schemas/orderSchema.js"

import CreateOrderController from "../controllers/order/CreateOrderController.js"
import ShowOrderController from "../controllers/order/ShowOrderController.js"
import ListOrderController from "../controllers/order/ListOrderController.js"

const orderRouter = Router()

orderRouter.get(
  "/",
  validateAuth,
  new ListOrderController().handle
)
orderRouter.get(
  "/:order_id",
  validateSchema(orderIdSchema),
  validateAuth,
  new ShowOrderController().handle
)
orderRouter.post(
  "/",
  validateAuth,
  validateSchema(createOrderSchema),
  new CreateOrderController().handle
)

export default orderRouter