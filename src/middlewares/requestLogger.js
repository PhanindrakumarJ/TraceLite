
const crypto = require('crypto');

function requestLogger(req, res, next) {

    // Generate a unique request ID
    const requestId = crypto.randomUUID();

    req.requestId = requestId;

    // Capture request start time
    const startTime = process.hrtime.bigint();

    // Attach request ID to the response
    res.setHeader('X-Request-ID', requestId);

    // Listen for response completion
    res.on('finish', () => {

        const endTime = process.hrtime.bigint();

        const duration = Number(endTime - startTime) / 1_000_000;

        const telemetry = {
            requestId: requestId,
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            durationMs: Number(duration.toFixed(2)),
            timestamp: new Date().toISOString()
        };

        console.log(telemetry);

    });

    next();
}

module.exports = requestLogger;
