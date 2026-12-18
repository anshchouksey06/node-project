
const bcrypt = require("bcrypt");
const User = require("../models/scheme.js");
const { isSignUpvalid } = require("../utils/isSingUpValid.js");
const cookieParser = require("cookie-parser");
const { userAuth } = require("../middlewares/userAuth.js");
const express=require("express");
const authRouter=express.Router();
authRouter.use(express.json());
authRouter.use(cookieParser());


// ======= POST API FOR SIGN UP ============
authRouter.post("/user/signUp", async (req, res) => {
    const { firstName, lastName, emailId, password,age,gender} = req.body;

    try {
        // ---- validate the user details ----------
        isSignUpvalid(req);

        // ---- hashing the password ----------------
        const hashPassword = await bcrypt.hash(password, 10);

        // ==== creating the 1st instance of a user ====
        const user = new User({
            firstName,
            lastName,
            emailId,
            password: hashPassword,
            age,
            gender,
        });

        await user.save();

        res.send("sign up completed");

    } catch (err) {
        res.status(400).send("error " + err.message);
    }
});

//================ POST API FOR SIGN IN ==========
authRouter.post("/user/login", async (req, res) => {
    const { emailId, password } = req.body;

    try {
        // ------ find the email in db -----------------
        const user = await User.findOne({ emailId: emailId });

        if (!user) {
            return res.status(400).send("invalid credentials");
        }

        // -------- checking the hashed password ------------
        const isvalidPass = await user.validatePaswword(password);

        if (!isvalidPass) {
            return res.status(400).send("invalid credentials");
        }

        // create a JWT token
        const token = await user.getjwtTokens();

        // Send to user
        res.cookie("token", token, {
            httpOnly: true
        });

        res.send("login successful");

    } catch (err) {
        res.status(400).send(err.message);
    }
});

//================ POST API LOGOUT ==========
authRouter.post("/user/logout",async (req,res)=>{
   const token = req.cookies.token;
    res.cookie("token",token,{
        expires:new Date(0)
    }).send("logout Successfuly")

})
module.exports = { authRouter };