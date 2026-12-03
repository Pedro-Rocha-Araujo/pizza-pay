import { Request, Response } from "express"

export default class CreateUserController {
  handle(request: Request, response: Response) {
    const { name, email, password } = request.body
  }
}