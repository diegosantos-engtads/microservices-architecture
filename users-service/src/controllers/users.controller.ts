import { Request, Response } from 'express'
import { User } from '../models/user.model.js'

export const getUsers = async (_: Request, res: Response) => {
  const users = await User.find()
  return res.json(users)
}

export const createUser = async (req: Request, res: Response) => {
  const user = await User.create(req.body)
  return res.status(201).json(user)
}
