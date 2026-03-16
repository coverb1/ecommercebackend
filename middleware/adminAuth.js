import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
    try {
        const { token } = req.headers
        if (!token) {
            return res.json(({ success: false, message: 'Token not found' }))
        }
        const token_decoder = jwt.verify(token, process.env.JWT_SECRET);
        if (token_decoder.email !== process.env.ADMIN_EMAIL &&
            token_decoder.password !== process.env.ADMIN_PASSWORD) {
            return res.json(({ success: false, message: 'Not Authorized login again' }))
        }
        next()
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export default adminAuth