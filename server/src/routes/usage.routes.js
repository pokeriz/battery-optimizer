const express = require("express");
const {addUsage, getUsage } = require("../data/usageStore");

const router = express.Router();

// Post Battery Usage Data
router.post("/", (req, res) => {
    const usageEntry = {
        timestamp: Date.now(),
        batteryLevel: req.body.batteryLevel,
        screenOn: req.body.screenOn
    };
    
    addUsage(usageEntry);

    res.status(201),json({
        message: "Usage data recorded",
        data: usageEntry
    });
});

// Get All Usage Data
router.get("/", (req, res) => {
    res.json(getUsage());
});

module.exports = router;

//RESTful design, seperate logic from storage