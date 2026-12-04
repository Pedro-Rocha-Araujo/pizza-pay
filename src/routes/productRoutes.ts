import { Router } from "express"
import validateAuth from "../middlewares/validateAuth.js"
import validateSchema from "../middlewares/validateSchema.js"
import { createProductSchema, productIdSchema } from "../schemas/productSchema.js"

import ListProductController from "../controllers/product/ListProductController.js"
import ShowProductController from "../controllers/product/ShowProductController.js"
import CreateProductController from "../controllers/product/CreateProductController.js"

const productRouter = Router()

productRouter.get(
  "/",
  validateAuth,
  new ListProductController().handle
)
productRouter.get(
  "/:product_id",
  validateSchema(productIdSchema),
  validateAuth,
  new ShowProductController().handle
);
productRouter.post(
  "/",
  validateAuth,
  validateSchema(createProductSchema),
  new CreateProductController().handle
)

export default productRouter