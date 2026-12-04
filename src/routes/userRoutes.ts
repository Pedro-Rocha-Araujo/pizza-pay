import { Router } from "express"
import validateSchema from "../middlewares/validateSchema.js"
import { createUserSchema, loginUserSchema } from "../schemas/userSchema.js"

import UserProfileController from "../controllers/user/UserProfileController.js"
import CreateUserController from "../controllers/user/CreateUserController.js"
import LoginUserController from "../controllers/user/LoginUserService.js"
import validateAuth from "../middlewares/validateAuth.js"

const userRouter = Router()

/**
 * @swagger
 * /users/profile/:
 *   get:
 *     summary: Retorna o perfil do usuário autenticado
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil do usuário
 *       401:
 *         description: Token ausente ou inválido
 */

userRouter.get(
  "/profile/", 
  validateAuth,
  new UserProfileController().handle
)

/**
 * @swagger
 * /users/register/:
 *   post:
 *     summary: Cadastra um novo usuário
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pedro
 *               email:
 *                 type: string
 *                 example: pedro@email.com
 *               password:
 *                 type: string
 *                 example: senha123
 *     responses:
 *       201:
 *         description: Usuário cadastrado
 *       400:
 *         description: Dados inválidos ou e-mail já cadastrado
 */

userRouter.post(
  "/register/", 
  validateSchema(createUserSchema), 
  new CreateUserController().handle
)

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Realiza login do usuário
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: pedro@email.com
 *               password:
 *                 type: string
 *                 example: senha123
 *     responses:
 *       200:
 *         description: Login realizado com sucesso. Retorna o token JWT.
 *       401:
 *         description: E-mail ou senha incorretos
 */

userRouter.post(
  "/login/", 
  validateSchema(loginUserSchema),
  new LoginUserController().handle
)

export default userRouter