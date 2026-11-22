const telemetryValidator = require('../validators/telemetryValidator');

async function processTelemetry(telemetryData) {

    const validationResult =
        telemetryValidator.validateTelemetry(telemetryData);

    if (!validationResult.valid) {

        const error = new Error(validationResult.message);

        error.statusCode = 400;

        throw error;
    }

    return {
        received: true,
        application: telemetryData.application,
        eventType: telemetryData.eventType,
        processedAt: new Date().toISOString()
    };
}

module.exports = {
    processTelemetry
};
