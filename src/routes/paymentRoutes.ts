import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { verifyPaymentSchema, createPaymentSchema } from "../schemas/paymentSchema.js"

import CreatePaymentController from "../controllers/payment/CreatePaymentController.js"
import ShowPaymentController from "../controllers/payment/ShowPaymentController.js"
import CheckPaymentController from "../controllers/payment/CheckPaymentController.js"
import FinishPaymentController from "../controllers/payment/FinishPaymentController.js"

const paymentRouter = Router()

paymentRouter.get(
  "/:payment_id",
  validateSchema(verifyPaymentSchema),
  validateAuth,
  new ShowPaymentController().handle
)
paymentRouter.get(
  "/:payment_id/check",
  validateAuth,
  validateSchema(verifyPaymentSchema),
  new CheckPaymentController().handle
)
paymentRouter.post(
  "/",
  validateSchema(createPaymentSchema),
  validateAuth,
  new CreatePaymentController().handle
)
paymentRouter.patch(
  "/:payment_id/finish",
  validateAuth,
  validateSchema(verifyPaymentSchema),
  new FinishPaymentController().handle
);

export default paymentRouter