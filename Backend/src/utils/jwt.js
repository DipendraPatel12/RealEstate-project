const jwt = require("jsonwebtoken")
require("dotenv").config({ quiet: true })
const SECRET_KEY = process.env.SECRET_KEY;

const generateAccesssToken = (user) => {
    try {
        return jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: '1d' })
    } catch (error) {
        console.error("Error while generating Token", error)
        throw error

    }
}

const verifyToken = (token) => {
    try {
        return jwt.verify(token, SECRET_KEY)
    } catch (error) {
        console.error("Error while Verifying Token", error)
        throw error
    }

}

module.exports = { generateAccesssToken, verifyToken }