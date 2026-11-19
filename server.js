
const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        service: 'TraceLite',
        status: 'Healthy',
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`TraceLite running on port ${PORT}`);
});
