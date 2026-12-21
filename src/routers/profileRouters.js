

const express=require("express");
const profileRouters=express.Router();
const {isvalidProfileRequest} =require("../utils/isvalidProfileRequest.js")
const { userAuth } = require("../middlewares/userAuth.js");


// ========== Profile view  ===================
profileRouters.get("/user/profile/view", userAuth, async (req, res) => {
    try {
        res.send(req.user);

    } catch (err) {
        res.status(400).send(err.message);
    }
});

// ===========profile update=========
profileRouters.patch("/user/profile/update", userAuth, async (req, res) => {
    try {
        const user = req.user;

        const allowedFields = ["firstName", "lastName", "age", "gender","photoUrl"];

        // Check whether request contains only allowed fields
        const isAllowed = Object.keys(req.body).every((field) =>
            allowedFields.includes(field)
        );

        if (!isAllowed) {
            return res.status(400).json({
                message: "You cannot update these fields"
            });
        }

        // Prevent empty update requests
        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Please provide fields to update"
            });
        }

        // Update only allowed fields
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                user[field] = req.body[field];
            }
        });

        await user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});


module.exports ={profileRouters};

