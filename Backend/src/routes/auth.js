const express = require('express');
const { register, login } = require('../controllers/auth');
const validator = require("../middlewares/validator");
const { registerSchema, loginSchema } = require('../validators/auth');
const router = express.Router();

router.get("/", (req, res) => {
    res.render("index")
})

router.post("/api/register", validator(registerSchema), register)
router.post("/api/login", validator(loginSchema), login)

module.exports = router