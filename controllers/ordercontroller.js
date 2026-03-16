// placing order using stripe Method

import orderModel from "../models/orderModel.js"
import { userModel } from "../models/userModel.js"
import Stripe from "stripe"

// global variables
const currency = 'inr'
const deliveryCharges = 10

const stripe = new Stripe(process.env.STRIPE_SECRETE_KEY)

const placeOrder = async (req, res) => {
    try {
        const { items, amount, address } = req.body
        const userId = req.userId

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "Stripe",
            payment: false,
            date: Date.now()
        }
        const newOrder = await orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId, { cartData: {} })
        return res.json({ success: true, message: 'order placed' })
    } catch (error) {
        console.log(error)
        return res.json(({ error: error.message }))
    }
}

// placing order using razor Method
const placeOrderRazor = async (req, res) => {
    try {
        const { items, amount, address } = req.body
        const userId = req.userId

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "placeOrderRazor",
            payment: false,
            date: Date.now()
        }
        const newOrder = await orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId, { cartData: {} })
        return res.json({ success: true, message: 'order placed' })
    } catch (error) {
        console.log(error)
        return res.json(({ error: error.message }))
    }
}

// placing order using stripe Method

const placeOrderStripe = async (req, res) => {
    try {
        const { items, amount, address } = req.body
        const userId = req.userId
        const { origin } = req.headers; // this will get the url of the website

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "stripePayment",
            payment: false,
            date: Date.now()
        }
        const newOrder = await orderModel(orderData)
        await newOrder.save()
        //here we are converting our items into stripe format
        const line_items = items.map((item) => ({
            //stripe requires
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }))
        line_items.push({
            price_data: {
                currency: currency,
                product_data: {
                    name: 'delivery charges'
                },
                unit_amount: deliveryCharges * 100
            },
            quantity: 1
        })
        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: 'payment',
        })
        res.json({ success: true, session_url: session.url })
    } catch (error) {
        console.log(error)
        return res.json(({ error: error.message }))
    }
}

// all orders from admin panel

//verify stripe

const verfystripe = async (req, res) => {
    const { orderId, success } = req.body
    const userId = req.userId
    console.log(userId)

    try {
        if (success === 'true') {
            await orderModel.findByIdAndUpdate(orderId, { payment: true })
            await userModel.findByIdAndUpdate(userId, { cartData: {} })
            res.json({ success: true })
        }
        else {
            await orderModel.findByIdAndDelete(orderId)
            res.json({ success: false })
        }
    } catch (error) {
        console.log(error)
        return res.json(({ error: error.message }))
    }

}

const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        return res.json({ success: true, message: 'All order gotten', orders })
    } catch (error) {
        return res.json(({ error: error.message }))
    }
}

// user data for frontend

const userOrder = async (req, res) => {
    try {
        const userId = req.userId
        const orders = await orderModel.find({ userId })
        return res.json({ success: true, message: 'order gotten', orders })
    } catch (error) {
        return res.json(({ error: error.message }))
    }
}

// update  order status

const updateStatus = async (req, res) => {
    try {

        const { orderId, status } = req.body
        console.log(orderId)

        if (!orderId) {
            return res.json({ success: false, message: 'orderId not found' })
        }
        const results = await orderModel.findByIdAndUpdate(orderId, { status })
        return res.json({ success: true, message: 'order updatted', results })
    } catch (error) {
        return res.json(({ error: error.message }))
    }
}

export { updateStatus, userOrder, allOrders, placeOrder, placeOrderRazor, placeOrderStripe, verfystripe }