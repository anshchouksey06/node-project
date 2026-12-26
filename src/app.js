
require("dotenv").config();
const connectDB = require("./config/database");

// ========== enable express =============
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors=require("cors");
app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true,
    })
)
app.use(express.json());
app.use(cookieParser());
  const {RequestRouters}=require("./routers/RequestRouters")
 const { authRouter } = require("./routers/authRouter");
const {profileRouters}=require("./routers/profileRouters")
 const {userConnectionRouter}=require("./routers/userConnectionRequestData.js");
const { changePasswordRoute } = require("./routers/passwordChangeRouter.js");
// const {paymentRouter}=require("./routers/paymentRouter.jsx")
// ========================api calling===================
  app.use("/",authRouter);
  app.use("/",profileRouters);
 app.use("/",RequestRouters);
app.use("/",userConnectionRouter)
app.use("/",changePasswordRoute);
// app.use("/",paymentRouter)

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
