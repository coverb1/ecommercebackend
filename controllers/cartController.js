import { userModel } from "../models/userModel.js"


// Add to user  cart  
const addToCart = async (req, res) => {
    try {
        const { itemId, size } = req.body
        const userId = req.userId
        if (!userId) {
            res.json({ success: false, message: "there is no token" })
        }
        // go to database find user id and save it in cartData
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData

        // if the product exist in cart
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1 // if user add size already exist add 
            }
            else {
                cartData[itemId][size] = 1 // if user add size  not exist make it one 
            }
        }
        else {
            cartData[itemId] = {} // if product does not exist create empty object and  size is equal to one
            cartData[itemId][size] = 1
        }
        await userModel.findByIdAndUpdate(userId, { cartData })
        res.json({ success: true, message: "Item added to cart well", cartData })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

// update user cart
// Change the quantity of a product in the cart.
const updateCart = async (req, res) => {
    try {
        const {itemId, size, quantity } = req.body
        const userId=req.userId
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData

        cartData[itemId][size] = quantity
        await userModel.findByIdAndUpdate(userId, { cartData })
        res.json({ success: true, message: "cart updated", cartData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// get User cart data

const getUserCart = async (req, res) => {
    try {
       const userId = req.userId
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData
        res.json({ success: true, message: "cart updated", cartData })

        res.json({ success: true, cartData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

const Deletecart = async (req, res) => {
    try {
        const { itemId } = req.params
        const userId = req.userId
        // find user
        const userData = await userModel.findById(userId);
        if (!userData) {
         return   res.json({ success: false, message: "user not found" })
        }

        if (userData.cartData[itemId]) {
            delete userData.cartData[itemId]
            userData.markModified('cartData')
        }
        else {
        return   res.status(404).json({ success: false, message: "Item not found in cart" })
        }
        await userData.save()
        res.json({ success: true, message: "Item deleted successfully", cart: userData.cartData });
    } catch (error) {
 return res.json({ success: false, message: error.message })
    }
}

export { addToCart, updateCart, getUserCart ,Deletecart }