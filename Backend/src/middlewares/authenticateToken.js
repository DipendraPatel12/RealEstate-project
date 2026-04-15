const { response } = require("express")
const { verifyToken } = require("../utils/jwt")

const authenticateToken = async (req, res, next) => {
    try {
        const token = req?.cookie?.accessToken
        if (!token) {
            return response(res, 401, 'Invalid credentials')
        }
        const tokenVaild = verifyToken(token);

        if (!tokenVaild) {
            return response(res, 403, 'Invalid credentials')
        }
        next()
    } catch (error) {
        console.error("Error while Authenticating Token", error)

    }

}

module.exports = authenticateToken