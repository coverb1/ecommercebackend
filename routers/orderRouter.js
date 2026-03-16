import express from 'express'
import { placeOrder,placeOrderRazor,updateStatus,userOrder,allOrders, placeOrderStripe, verfystripe } from '../controllers/ordercontroller.js'
import adminAuth from '../middleware/adminAuth.js';
import userAutha from '../middleware/auth.js'

const orderRouter=express.Router()

// admin features
orderRouter.get('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)

// payment features
orderRouter.post('/place',userAutha,placeOrder)
// orderRouter.post('/stripe',userAutha,placeOrder)
orderRouter.post('/rezor',userAutha,placeOrderRazor)
//using stripe
orderRouter.post('/stripe',userAutha,placeOrderStripe)
// user feature

orderRouter.get('/userorders',userAutha,userOrder)

//verify payment
orderRouter.post('/verifystripe',userAutha,verfystripe)

export default orderRouter