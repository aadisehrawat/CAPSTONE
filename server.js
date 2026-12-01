require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to SkillSwap API!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "SkillSwap Backend is Running!"
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`SkillSwap Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server Error:", error.message);
        process.exit(1);
    }
};

startServer();