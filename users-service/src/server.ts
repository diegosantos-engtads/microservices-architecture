import express from 'express'
import mongoose from 'mongoose'
import { config } from 'dotenv'
import { User } from './models/user.model.js'

config()

const app = express()
app.use(express.json())

// --- Mongo ---
mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Erro ao conectar Mongo:', err))

// --- Rotas ---
app.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'users-service' })
})

app.get('/users', async (_, res) => {
  const users = await User.find()
  res.json(users)
})

app.post('/users', async (req, res) => {
  const user = await User.create(req.body)
  res.status(201).json(user)
})

// --- Server ---
app.listen(process.env.PORT, () => {
  console.log(`Users-service rodando na porta ${process.env.PORT}`)
})
