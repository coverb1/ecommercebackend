
// Router for user login
import { userModel } from "../models/userModel.js";
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json(({ success: true, message: 'user does not exits' }))
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.json(({ success: false, message: 'Invalid password' }))
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
        await user.save()
        return res.json(({ success: true, message: 'Login successful', token, id: user._id }))
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// router for user registet

const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.json({ success: false, message: "please provide all details" })
        }

        // checking if user already exit or not

        const exits = await userModel.findOne({ email })
        if (exits) {
            return res.json({ success: false, message: "User already exist" })
        }

        if (!validator.isEmail(email)) {
            return res.json(({ success: false, message: 'please enter valid email' }))
        }

        if (password.length < 8) {
            return res.json(({ success: false, message: 'please enter strongPassword' }))
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await userModel.create({
            name,
            email,
            password: hashedPassword,
            role: 'user'
        })
        await newUser.save()
        return res.json(({ success: true, message: 'user successuful created ' }))
    } catch (error) {
        return res.json(({ error: error.message }))
    }

}
// Rounter for Admin
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body

        // find if admin is in database
        const admin = await userModel.findOne({ email })
        console.log(admin)
        if (!admin) {
            return res.json(({ success: false, message: 'user does not exist in database ' }))
        }

        const ismatch = await bcrypt.compare(password, admin.password)
        if (!ismatch) {
            return res.json(({ success: false, message: 'Invalid password' }))
        }
        if (admin.email !== email) {
            return res.json(({ success: false, message: 'this email is invalid' }))
        }
        const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '7d' })
        console.log(token)
        return res.json(({ success: true, token, admin: admin }))
    } catch (error) {
        return res.json(({ error: error.message }))
    }
}
export { loginUser, registerUser, loginAdmin }