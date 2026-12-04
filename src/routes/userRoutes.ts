import { Router } from "express"
import validateSchema from "../middlewares/validateSchema.js"
import { createUserSchema, loginUserSchema } from "../schemas/userSchema.js"

import UserProfileController from "../controllers/user/UserProfileController.js"
import CreateUserController from "../controllers/user/CreateUserController.js"
import LoginUserController from "../controllers/user/LoginUserService.js"
import validateAuth from "../middlewares/validateAuth.js"

const userRouter = Router()

userRouter.get(
  "/profile/", 
  validateAuth,
  new UserProfileController().handle
)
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