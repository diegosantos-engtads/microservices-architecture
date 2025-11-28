import express from 'express'
import axios from 'axios'
import 'dotenv/config'

const app = express()
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', gateway: true })
})

app.get('/users', async (_req, res) => {
  const response = await axios.get(`${process.env.USERS_URL}/users`)
  res.json(response.data)
})

app.post('/users', async (req, res) => {
  const response = await axios.post(`${process.env.USERS_URL}/users`, req.body)
  res.json(response.data)
})

app.get('/orders', async (_req, res) => {
  const response = await axios.get(`${process.env.ORDERS_URL}/orders`)
  res.json(response.data)
})

app.post('/orders', async (req, res) => {
  const response = await axios.post(
    `${process.env.ORDERS_URL}/orders`,
    req.body,
  )
  res.json(response.data)
})

app.listen(process.env.PORT, () => {
  console.log(`API Gateway rodando na porta ${process.env.PORT}`)
})
