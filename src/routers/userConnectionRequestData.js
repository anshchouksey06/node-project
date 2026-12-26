const express = require("express");
const { userAuth } = require("../middlewares/userAuth");
const connectionRequest = require("../models/connectionRequestscheme");
const User = require("../models/scheme");

const userConnectionRouter = express.Router();

const USER_FIELDS = [
  "firstName",
  "lastName",
  "age",
  "gender",
  "photoUrl",
  "about",
  "skills",
];

// =================== VIEW REQUESTED LIST API ===========================
userConnectionRouter.get("/user/view/request", userAuth, async (req, res) => {
  try {
    const user = req.user;

    const seeConnectioRequest = await connectionRequest
      .find({
        touserid: user._id,
        status: "interested",
      })
      .populate("fromuserid", USER_FIELDS);

    res.json({
      message: "send data successfully",
      seeConnectioRequest: seeConnectioRequest.filter((row) => row.fromuserid),
    });
  } catch (err) {
    res.status(400).json({
      message: "invalid data asked " + err.message,
    });
  }
});

// ======================== CONNECTED PEOPLE LIST ==========================
userConnectionRouter.get("/user/view/accepted", userAuth, async (req, res) => {
  try {
    const user = req.user;

    const findUser = await connectionRequest
      .find({
        $or: [
          { touserid: user._id, status: "accepted" },
          { fromuserid: user._id, status: "accepted" },
        ],
      })
      .populate("fromuserid", USER_FIELDS)
      .populate("touserid", USER_FIELDS);

    const data = findUser
      .filter((row) => row.fromuserid && row.touserid)
      .map((row) =>
        row.fromuserid._id.equals(user._id) ? row.touserid : row.fromuserid
      );

    res.json({
      message: "succefully received accepted list",
      data,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// ==================================================
//                     FEED API
// ==================================================
userConnectionRouter.get("/user/feed", userAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skipLimit = (page - 1) * limit;
    const user = req.user;

    const notAllowPeople = await connectionRequest
      .find({
        $or: [{ touserid: user._id }, { fromuserid: user._id }],
      })
      .select("touserid fromuserid");

    const hideThePeople = new Set();

    notAllowPeople.forEach((row) => {
      hideThePeople.add(row.fromuserid.toString());
      hideThePeople.add(row.touserid.toString());
    });

    const feed = await User.find({
      $and: [
        { _id: { $nin: Array.from(hideThePeople) } },
        { _id: { $ne: user._id } },
      ],
    })
      .select(USER_FIELDS)
      .skip(skipLimit)
      .limit(limit);

    res.json({
      message: "sussefully sended data",
      data: feed,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

module.exports = {
  userConnectionRouter,
};
