const express = require("express");
const authRouter = require("./routes/auth.route.js");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const incidentRouter = require("./routes/incidentRoutes.js");

const app = express();

app.use(
    cors({
        origin: "http://localhost:3000",
        credentials: true,
    })
);

console.log("✅ CORS CONFIGURED FOR http://localhost:3000");

app.use(cookieParser());
app.use(express.json());
app.use("/api/incidents", incidentRouter);
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
    res.send("server is running");
});

module.exports = app;