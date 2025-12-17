const express = require("express");
const usageRoutes = require("./routes/usage.routes");

const app = express();

app.use(express.json());

//health check

app.get("/health", (req, res) => {
    res.json({status: "ok"});

});

//API routes
app.use("/usage", usageRoutes);

module.exports = app;
