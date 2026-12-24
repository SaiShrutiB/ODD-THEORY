
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "ODD THEORY API is running!"
    });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, (err) => {
    if (err) {
        console.error("Failed to start server:", err.message);
        process.exit(1);
    }

    console.log(`ODD THEORY server running on port ${PORT}`);
});

