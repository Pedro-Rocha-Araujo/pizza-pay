import { Request, Response, NextFunction } from "express"
import { ZodType, ZodError } from "zod"

export default function validateSchema(schema: ZodType) {
  return async (request: Request, response: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: request.body,
        query: request.query,
        params: request.params
      })
      return next()
    } catch(error) {
       if(error instanceof ZodError) {
        return response.status(400).json({ 
          error: "Erro na validação",
          details: error.issues.map(issue=>({
            field: issue.path.slice(1).join("."),
            message: issue.message
          }))
        })
      }

      return response.status(500).json({
        Message: "Erro no servidor"
      })
    }
  }
}