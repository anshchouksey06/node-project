
require("dotenv").config();
const connectDB = require("./config/database");

// ========== enable express =============
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cookieParser());
  const {RequestRouters}=require("./routers/RequestRouters")
 const { authRouter } = require("./routers/authRouter");
const {profileRouters}=require("./routers/profileRouters")
 const {userConnectionRouter}=require("./routers/userConnectionRequestData.js")
// ========================api calling===================
  app.use("/",authRouter);
  app.use("/",profileRouters);
 app.use("/",RequestRouters);
app.use("/",userConnectionRouter)

// ====== MONGO DB CONNECTION and SERVER MAKING ===========
connectDB()
    .then(() => {
        app.listen(2300, () => {
            console.log("hello creating the server");
        });
    })
    .catch((err) => {
        console.error("Database connection failed:", err.message);
        process.exit(1);
    });
