const express = require("express");
const app = express();
const connectDb = require('./src/config/db')
const path = require('path')
require("dotenv").config({ quiet: true })
const port = process.env.PORT

const authRoutes = require("./src/routes/auth")
const expressLayouts = require('express-ejs-layouts');
app.use(express.static("public"));
app.use(expressLayouts)
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));
app.set('layout', 'layouts/layout')
app.get("/", (req, res) => {
    res.render("index");
});

app.use("/auth", authRoutes)



connectDb()
app.listen(port, () => {
    console.log("Server is listening on port", port)
})