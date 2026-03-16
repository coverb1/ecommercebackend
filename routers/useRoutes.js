import express from 'express'
import { loginAdmin,loginUser,registerUser } from '../controllers/userController.js'

const userRouter=express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/loginadmin',loginAdmin)
userRouter.post('/loginUser',loginUser)

export default userRouter;