
## === DELETE API =====
app.delete("/user", async (req, res) => {
    const userId = req.body.userId;

    try {
        await User.findByIdAndDelete(userId);
        res.send("successfully deleted");

    } catch (err) {
        res.status(404).send(err.message);
    }

    console.log("deleted");
});


 ## ====== UPDATE API ============
app.patch("/user", async (req, res) => {
    const userId = req.body.id;
    const data = req.body.data;

    try {
        const userUpdation = await User.findByIdAndUpdate(
            userId,
            data,
            { new: true, runValidators: true }
        );

        if (!userUpdation) {
            res.status(404).send("not a user");
        } else {
            res.send("successfully updated");
        }

    } catch (err) {
        res.status(404).send(err.message);
    }

    console.log("successfully did update api");
});



## === GET API ====
app.get("/user", async (req, res) => {
    const email = req.query.emailId;

    try {
        const userInfo = await User.find({ emailId: email });

        if (userInfo.length === 0) {
            return res.status(404).send("no info of user");
        } else {
            res.send(userInfo);
        }

    } catch (err) {
        res.status(404).send(err.message);
    }

    console.log("successfully did get api");
});




