const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require("dotenv").config();
const userScheme = new mongoose.Schema(
  {
    firstName: {
      type: String,
      minlength: 3,
      maxlength: 20,
      required: true,
      lowercase: true,
      trim: true,
    },
    lastName: {
      type: String,
     
      maxlength: 20,
      lowercase: true,
      trim: true,
    },
    emailId: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (value) => validator.isEmail(value),
        message: "Email is not valid: {VALUE}",
      },
    },
    password: {
      type: String,
      required: true,
      select: false, // hidden from every query unless you use .select("+password")
    },
    age: {
      type: Number,
      min: 18,
    },
    gender: {
      type: String,
    },
    about: {
      type: String,
      default: "This is a profile of immortals",
    },
    skills: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: "You can add at most 10 skills",
      },
    },
    photoUrl: {
      type: String,
      trim: true,
      default: "https://geographyandyou.com/images/user-profile.png",
    },
  },
  { timestamps: true }
);

// ================== GET TOKEN ================
userScheme.methods.getjwtTokens = function () {
  return jwt.sign({ _id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

// ================== VALIDATE PASSWORD ================
userScheme.methods.validatePassword = async function (userInputPassword) {
  return bcrypt.compare(userInputPassword, this.password);
};

module.exports = mongoose.model("User", userScheme);