import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routers/useRoutes.js'
import productRouter from './routers/productsRoutes.js'
import cartRouter from './routers/cartRoutes.js'
import orderRouter from './routers/orderRouter.js'

// App Config

const app =express()
const port=process.env.PORT || 4000
connectDB()
connectCloudinary()
// middleware

app.use(express.json())
app.use(cors())

// api endpoints

app.use('/api/user',userRouter)
app.use('/api/products',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)

app.get('/',(req,res)=>{
    res.send('API Working')
})
app.listen(port, () => {
  console.log(`Database connected well`)
  console.log(`Cloudinary connected well`)
  console.log(`Server started on http://localhost:${port}`)
})