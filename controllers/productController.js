import { v2 as cloudinary } from 'cloudinary'
import { productModel } from '../models/productModels.js'
// function for add product
const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, sizes, date } = req.body
        const image1 = req.files.image1 && req.files.image1[0]
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined)
        // upload in cloudinary
        const imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' })
                return result.secure_url
            })
        )

        // uplaod in mongoo db
        const productdata = {
            name,
            description,
            price: Number(price),
            category,
            sizes: JSON.parse(sizes),
            images: imagesUrl,
            date: Date.now()
        }
        console.log(productdata)
        const product = new productModel(productdata)
       const savedproduct= await product.save()
        return res.json({success:true ,message:"Product added" ,product:savedproduct})


    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// function for list of all products
const listProducts = async (req, res) => {

    try {
        const allProducts = await productModel.find({})
        return res.json({ success: true, allProducts })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }

}

// function for removing products
const removeProducts = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: 'product removed' })
    } catch (error) {
        res.json({ success: false, message: error.message })

    }
}

// function for single products
const singleproducts = async (req, res) => {
    try {

        const { productId } = req.body
        const product = await productModel.findById(productId)
        res.json({ success: true, product })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export { addProduct, listProducts, removeProducts, singleproducts }