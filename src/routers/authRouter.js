const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/scheme.js");
const { isSignUpvalid } = require("../utils/isSingUpValid.js");

const authRouter = express.Router();

// ======= POST API FOR SIGN UP ============
authRouter.post("/user/signUp", async (req, res) => {
  try {
    // validate the user details first
    isSignUpvalid(req);

    const {
      firstName,
      lastName,
      emailId,
      password,
      age,
      gender,
      about ,
      photoUrl,
      skills,
    } = req.body;

    // hash the password
    const hashPassword = await bcrypt.hash(password, 10);

    // create the instance of the user
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: hashPassword,
      age,
      gender,
      about :about || undefined,
      photoUrl:photoUrl || undefined,
      skills,
    });

    await user.save();

const token = user.getjwtTokens();

    // Set authentication cookie
    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    // Don't send password to frontend
    const userObj = user.toObject();
    delete userObj.password;


    res.json({
      message:"sign up completed",
      data:userObj,
    });
  } catch (err) {
    res.status(400).send("error " + err.message);
  }
});

// ================ POST API FOR SIGN IN ==========
authRouter.post("/user/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    // password is hidden by default in the schema, so ask for it here
    const user = await User.findOne({ emailId }).select("+password");

    if (!user) {
      return res.status(400).send("invalid credentials");
    }

    const isValidPass = await user.validatePassword(password);
    if (!isValidPass) {
      return res.status(400).send("invalid credentials");
    }

    // create a JWT token
    const token = user.getjwtTokens();

    // cookie lives as long as the JWT (1 day), so reloads and restarts keep you logged in
    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    // never send the hashed password back
    const userObj = user.toObject();
    delete userObj.password;

    res.json({
      message: "successful login",
      data: userObj,
    });
  } catch (err) {
    res.status(400).send(err.message);
  }
});

// ================ POST API LOGOUT ==========
authRouter.post("/user/logout", (req, res) => {
  res.clearCookie("token");
  res.send("logout successfully");
});

module.exports = { authRouter };