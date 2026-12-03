import { prisma } from "../../config/prisma/prisma.js"

interface CreateUserServiceInterface {
  name: string,
  email: string,
  password: string
}

export default class CreateUserService {
  execute({ name, email, password }: CreateUserServiceInterface) {
    
  }
}