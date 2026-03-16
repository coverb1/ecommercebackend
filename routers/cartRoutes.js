import express from 'express'
import { addToCart,updateCart,getUserCart, Deletecart } from '../controllers/cartController.js'
import userAutha from '../middleware/auth.js'

const cartRouter=express.Router()

cartRouter.get('/get',userAutha,getUserCart)
cartRouter.post('/add',userAutha,addToCart)
cartRouter.post('/update',userAutha,updateCart)
cartRouter.delete('/delete/:itemId',userAutha,Deletecart)

export default cartRouter 