import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { userModel } from "../models/userModel.js";
import connectDB from "../config/mongodb.js";
import 'dotenv/config'



const seedAdmin = async () => {
    try {

        await connectDB()
        // checking if admin already exist
        const existingAdmin = await userModel.findOne({ email: "mucyobruce2003@gmail.com" })

        if (existingAdmin) {
            console.log("user does not exist")
        }

        const hashedPassword = await bcrypt.hash("kabanyana123cecile", 10)

        // creating admin user

        const admin = new userModel({
            name:"Mr Admin",
            email: "mucyobruce2003@gmail.com",
            password: hashedPassword,
            role: "admin"
        })
        await admin.save()
        console.log("Admin created successful", admin)
    } catch (error) {
       console.log(error)
    }
}
seedAdmin()