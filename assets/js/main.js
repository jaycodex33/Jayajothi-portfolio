const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 10000;
const HOST = "0.0.0.0";

// Security headers
app.disable("x-powered-by");

// Serve portfolio static files
app.use(
    express.static(__dirname, {
        index: "index.html",
        dotfiles: "deny"
    })
);

// Prevent access to server configuration files
app.use((req, res, next) => {
    const blockedFiles = [
        "/server.js",
        "/package.json",
        "/package-lock.json"
    ];

    if (blockedFiles.includes(req.path)) {
        return res.sendStatus(404);
    }

    next();
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Jayajothi Portfolio Server Running"
    });
});

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// 404 handler
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

// Start server
app.listen(PORT, HOST, () => {
    console.log(`Portfolio running on port ${PORT}`);
});