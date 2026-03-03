const express = require('express');
const app = express();

// Server ko JSON bhasha samajhne ke liye
app.use(express.json());

// Ye wo rasta hai jahan Android App aayega
app.post('/api/v1/create-payment', (req, res) => {
    
    // Server ne Android app ko wapas success ki 'Parchi' (JSON) bhej di
    res.json({
        success: true,
        transactionId: "TXN_" + Math.floor(Math.random() * 100000000),
        message: "Bhai, Vercel se Payment ekdum successful ho gaya!"
    });

});

// Vercel ke liye server export karna zaroori hai
module.exports = app;
