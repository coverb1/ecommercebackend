import jwt from "jsonwebtoken";


const userAutha = async (req, res, next) => {

    try {
        const { token } = req.headers
        if (!token) {
            return res.json(({ success: false, message: "Not authorised login " }))
        }
        const tokenDecoder = jwt.verify(token, process.env.JWT_SECRET)
        if (tokenDecoder.id) {
            req.userId = tokenDecoder.id
            next()
        }
         else {
            return res.json({ success: false, message: "Not authorised login again" })
        }
    } catch (error) {
        console.log(error)
        res.json(({ success: false, message: error.message }))
    }
}
export default userAutha