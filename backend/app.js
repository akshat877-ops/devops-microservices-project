require("dotenv").config();
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        message: "DevOps Microservices API - Version 2",
        version: "2.0.0"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP"
    });
});

app.get("/info", (req, res) => {
    res.json({
        application: "DevOps Project",
        environment: process.env.NODE_ENV || "development"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
