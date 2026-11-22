const telemetryValidator = require('../validators/telemetryValidator');
const telemetryRepository = require('../repositories/telemetryRepository');

async function processTelemetry(telemetryData) {

    const validationResult =
        telemetryValidator.validateTelemetry(telemetryData);

    if (!validationResult.valid) {

        const error = new Error(validationResult.message);

        error.statusCode = 400;

        throw error;
    }

    const result =
        await telemetryRepository.insertTelemetry(telemetryData);

    return {
        received: true,
        id: result.id,
        application: telemetryData.application,
        eventType: telemetryData.eventType,
        processedAt: new Date().toISOString()
    };
}

module.exports = {
    processTelemetry
};
