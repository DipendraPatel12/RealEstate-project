const { User } = require("../models")
const bcrypt = require("bcrypt")

const FindUser = async (body) => {
    try {
        return await User.findOne({ where: body })
    } catch (error) {
        throw error
    }
}

const CreateUser = async (body) => {
    try {
        return await User.create(body)
    } catch (error) {
        throw error
    }
}

const PasswordHashing = async (password) => {
    try {
        return await bcrypt.hash(password, 10)
    } catch (error) {
        throw error
    }
}

const ComparingPassword = async (password, userPassword) => {
    try {
        return await bcrypt.compare(password, userPassword)
    } catch (error) {
        throw error
    }

}


module.exports = { CreateUser, PasswordHashing, FindUser, ComparingPassword }