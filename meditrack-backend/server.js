const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
// Humne options hata diye hain kyunki naye Mongoose version mein ye default hote hain
mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000 // 5 seconds tak wait karega connection ke liye
})
    .then(() => {
        console.log("-----------------------------------------");
        console.log("🔥 BINGO! MongoDB Connected Successfully...");
        console.log("-----------------------------------------");
    })
    .catch(err => {
        console.log("-----------------------------------------");
        console.log("❌ Connection Failed!");
        console.log("Error Message:", err.message);
        console.log("-----------------------------------------");
    });

// Basic Route for Testing
app.get('/', (req, res) => {
    res.send('Meditrack Backend is Running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});