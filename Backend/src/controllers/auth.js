const response = require("../helpers/response");
const { User } = require("../models")
const bcrypt = require('bcrypt');
const { generateAccesssToken } = require("../utils/jwt");
const { CreateUser, PasswordHashing, FindUser, ComparingPassword } = require("../services/auth");
const register = async (req, res) => {
    try {
        const { email, password } = req.body
        const userExits = await FindUser({ email });
        if (userExits) {
            return response(res, 409, "user already exists")
        }
        const hashedPassword = await PasswordHashing(password)
        await CreateUser({ ...req.body, password: hashedPassword })
        return response(res, 201, "user created successfully")

    } catch (error) {
        console.error("Error while Registering User", error)
        return response(res, 500, 'Internal Server Error')
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const userExits = await FindUser({ email });
        if (!userExits) {
            return response(res, 403, "Invalid Credentials")
        }

        const check = await ComparingPassword(password, userExits.password)

        if (!check) {
            return response(res, 403, "Invalid Credentials")
        }
        const accessToken = generateAccesssToken(userExits)

        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            maxAge: 1 * 24 * 60 * 60 * 1000
        });
        console.log(accessToken)
        return response(res, 200, "user logged in successfully")

    } catch (error) {
        console.error("Error while login User", error)
        return response(res, 500, 'Internal Server Error')
    }
}

module.exports = { register, login }