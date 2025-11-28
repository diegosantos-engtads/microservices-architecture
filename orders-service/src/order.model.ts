import mongoose from 'mongoose'

export const Order = mongoose.model(
  'Order',
  new mongoose.Schema({
    product: String,
    quantity: Number,
    price: Number,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }),
)
