import { Router } from "express"

const router = Router()

router.get("/", (_request, response)=> {
  return response.status(200).json({ message: "Servidor Rodando" })
})

export default router