const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Config setup
dotenv.config();
const app = express();
const PORT = 3000;

// Middleware: Ye server ko JSON data samajhne mein madad karta hai
app.use(express.json());

// 1. DATABASE CONNECTION
// Agar aap local use kar rahe hain toh: 'mongodb://localhost:27017/nexus_crm'
// Agar error aaye toh port check karein (default 27017 hota hai)
mongoose.connect('mongodb://localhost:27017/nexus_crm')
    .then(() => console.log("Database Connected Successfully! ✅"))
    .catch((err) => console.log("Database Connection Error: ❌", err));

// 2. DATA SCHEMA (Structure)
// Hum batate hain ki stock mein kya-kya save hoga
const stockSchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    quantity: { type: Number, required: true },
    dateAdded: { type: Date, default: Date.now }
});

const Stock = mongoose.model('Stock', stockSchema);

// 3. ROUTES (Raste)

// Home Route: Check karne ke liye ki server chal raha hai ya nahi
app.get('/', (req, res) => {
    res.send("<h1>Nexus CRM Server is Running!</h1><p>Database connection check karein terminal mein.</p>");
});

// API Route: Naya stock item save karne ke liye
app.post('/add-stock', async (req, res) => {
    try {
        const newStock = new Stock({
            itemName: req.body.itemName,
            quantity: req.body.quantity
        });

        await newStock.save();
        res.status(201).json({ message: "Item successfully saved to Database! ✅" });
    } catch (err) {
        res.status(500).json({ error: "Data save karne mein dikat aayi.", details: err });
    }
});

// API Route: Saara stock dekhne ke liye (Get all items)
app.get('/get-stock', async (req, res) => {
    try {
        const allStock = await Stock.find();
        res.status(200).json(allStock);
    } catch (err) {
        res.status(500).json({ error: "Data fetch karne mein dikat aayi." });
    }
});

// 4. SERVER START
app.listen(PORT, () => {
    console.log(`🚀 Server is live on http://localhost:${PORT}`);
});