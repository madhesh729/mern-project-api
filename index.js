const express = require('express')
require('dotenv').config()
const cors = require('cors')
const cookieParser = require('cookie-parser')
const { StatusCodes } = require('http-status-codes')
const connectDb = require('./db/dbconfig')
const PORT = process.env.PORT

const app = express()

// body parser
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// cors
app.use(cors())

//cookie parser
app.use(cookieParser(process.env.SECRET_KEY))

// index controller
app.get(`/`, async (req, res) => {
    try {
        res.status(StatusCodes.OK).json({ message: 'Welcome to the project API' })
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: err.message })
    }
})

// api path
app.use(`/api/auth`, require('./route/auth.route'))

// listen

app.listen(PORT, () => {
    if(process.env.Mode === 'development'){
        connectDb(process.env.MONGO_LOCAL_DB, "development")
    } else if (process.env.Mode === 'production'){
        connectDb(process.env.MONGO_CLOUD_DB, "production")
    } else {
        console.log(`invalid mode`)
    }    

    console.log(`server is running @ http://localhost:${PORT}`)
})