import "dotenv/config"
import express from "express"
import cors from "cors"

import orderRouter from "./routes/orderRoutes.js"
import paymentRouter from "./routes/paymentRoutes.js"
import productRouter from "./routes/productRoutes.js"
import userRouter from "./routes/userRoutes.js"

import swaggerUi from "swagger-ui-express"
import { swaggerSpec } from "./config/swagger/swagger.js"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/orders", orderRouter)
//app.use("/payments", paymentRouter)
app.use("/products", productRouter)
app.use("/users", userRouter)

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 4000

// Rota do Swagger -> http://localhost:4000/api-docs/

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
});