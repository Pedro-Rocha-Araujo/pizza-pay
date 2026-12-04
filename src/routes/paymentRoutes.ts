import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { createPaymentSchema } from "../schemas/paymentSchema.js"

import CreatePaymentController from "../controllers/payment/CreatePaymentController.js"

const paymentRouter = Router()

paymentRouter.post(
  "/",
  validateSchema(createPaymentSchema),
  validateAuth,
  new CreatePaymentController().handle
)

export default paymentRouter