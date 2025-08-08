const { StatusCodes } = require('http-status-codes');

// register

const registerUser = async (req, res) => {
    try {
        let { name, email, mobile, password } = req.body

        // verify the email and mobile is registered or not
        let emailExists = await userModel.findOne({ email })
            if (emailExists) 
                return res.status(StatusCodes.CONFLICT).json({msg: `${email} already registered`})

        let mobileExists = await userModel.findOne({ mobile })
            if (mobileExists) 
                return res.status(StatusCodes.CONFLICT).json({msg: `${mobile} already registered`})

        // hash the password
        let hashPass = await userModel.hashPassword(password)

        let newUser = await userModel.create({ 
            name, 
            email, 
            mobile, 
            password: hashPass })

        res.status(StatusCodes.CREATED).json({
            msg: "User registered successfully",
            user: newUser}) 
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg: err.message })
    }
}
 
// login
const loginUser = async (req, res) => {
    try {
        res.json({msg: "login"})
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg: err.message })
    }
}

// logout
const logoutUser = async (req, res) => {
    try {
        res.json({msg: "logout"})
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg: err.message })
    }
}

// verify user token
const verifyUser = async (req, res) => {
    try {
        res.json({msg: "verify user"})
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg: err.message })
    }
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    verifyUser
}
