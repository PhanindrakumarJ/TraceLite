
function validateTelemetry(telemetryData) {

    if (
        !telemetryData ||
        typeof telemetryData !== 'object' ||
        Array.isArray(telemetryData)
    ) {
        return {
            valid: false,
            message: 'Telemetry payload must be an object'
        };
    }

    if (
        typeof telemetryData.application !== 'string' ||
        telemetryData.application.trim() === ''
    ) {
        return {
            valid: false,
            message: 'Application is required and must be a non-empty string'
        };
    }

    if (
        typeof telemetryData.eventType !== 'string' ||
        telemetryData.eventType.trim() === ''
    ) {
        return {
            valid: false,
            message: 'Event type is required and must be a non-empty string'
        };
    }

    if (
        telemetryData.statusCode !== undefined &&
        (
            !Number.isInteger(telemetryData.statusCode) ||
            telemetryData.statusCode < 100 ||
            telemetryData.statusCode > 599
        )
    ) {
        return {
            valid: false,
            message: 'Status code must be an integer between 100 and 599'
        };
    }

    if (
        telemetryData.durationMs !== undefined &&
        (
            typeof telemetryData.durationMs !== 'number' ||
            !Number.isFinite(telemetryData.durationMs) ||
            telemetryData.durationMs < 0
        )
    ) {
        return {
            valid: false,
            message: 'Duration must be a non-negative number'
        };
    }

    return {
        valid: true
    };
}

module.exports = {
    validateTelemetry
};
