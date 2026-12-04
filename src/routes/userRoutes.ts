import { Router } from "express"
import validateSchema from "../middlewares/validateSchema.js"
import { createUserSchema, loginUserSchema } from "../schemas/userSchema.js"

import CreateUserController from "../controllers/user/CreateUserController.js"
import LoginUserController from "../controllers/user/LoginUserService.js"

const userRouter = Router()

userRouter.post(
  "/register/", 
  validateSchema(createUserSchema), 
  new CreateUserController().handle
)
userRouter.post(
  "/login/", 
  validateSchema(loginUserSchema),
  new LoginUserController().handle
)

export default userRouter