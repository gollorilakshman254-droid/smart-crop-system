
const express = require("express");
const cors = require("cors");

const cropRoutes = require("./routes/cropRoutes");

const app = express();


// ==================================
// 1. MIDDLEWARE
// ==================================

app.use(cors());
app.use(express.json());


// ==================================
// 2. HOME / HEALTH CHECK API
// ==================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Crop System Backend Running"
    });
});


// ==================================
// 3. SMART CROP API ROUTES
// ==================================

app.use("/api/crop", cropRoutes);


// ==================================
// 4. 404 ERROR HANDLING
// ==================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});


// ==================================
// 5. GLOBAL ERROR HANDLING
// ==================================

app.use((err, req, res, next) => {

    console.error("Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});


// ==================================
// 6. EXPORT APP
// ==================================

module.exports = app;
