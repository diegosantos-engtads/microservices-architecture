import express from 'express'
import mongoose from 'mongoose'
import 'dotenv/config'
import { Order } from './order.model.js'

const app = express()
app.use(express.json())

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log('Orders MongoDB conectado'))
  .catch(err => console.error('Erro ao conectar Mongo:', err))

app.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'orders-service' })
})

app.get('/orders', async (_, res) => {
  const orders = await Order.find()
  res.json(orders)
})

app.post('/orders', async (req, res) => {
  const order = await Order.create(req.body)
  res.status(201).json(order)
})

app.listen(process.env.PORT, () => {
  console.log(`Orders-service rodando na porta ${process.env.PORT}`)
})
