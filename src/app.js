
const express = require('express');

const telemetryRoutes = require('./routes/telemetry.routes');
const requestLogger = require('./middlewares/requestLogger');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Built-in middleware
app.use(express.json());

// Custom middleware
app.use(requestLogger);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        service: 'TraceLite',
        status: 'Healthy',
        timestamp: new Date().toISOString()
    });
});

// Temporary error testing endpoint
app.get('/test-error', async (req, res) => {
    throw new Error('Stored procedure execution failed');
});

app.use('/api/telemetry', telemetryRoutes);
// Not-found middleware
app.use(notFoundHandler);

// Centralized error handler
app.use(errorHandler);

module.exports = app;
