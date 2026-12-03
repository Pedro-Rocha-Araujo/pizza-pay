import "dotenv/config"
import express from "express"
import cors from "cors"

import orderRouter from "./routes/orderRoutes.js"
import paymentRouter from "./routes/paymentRoutes.js"
import productRouter from "./routes/productRoutes.js"
import userRouter from "./routes/userRoutes.js"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/orders", orderRouter)
app.use("/payments", paymentRouter)
app.use("/products", productRouter)
app.use("/users", userRouter)

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
});