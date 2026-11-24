
const supportedEventTypes = [
    'ApiRequest',
    'ApiError',
    'HttpRateLimit',
    'MessageRateLimit',
    'SignalRConnection',
    'DatabaseError',
    'ApplicationHealth'
];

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
            message: 'Application is required'
        };
    }

    if (!supportedEventTypes.includes(telemetryData.eventType)) {
        return {
            valid: false,
            message: 'Unsupported event type'
        };
    }

    if (
        typeof telemetryData.timestamp !== 'string' ||
        Number.isNaN(Date.parse(telemetryData.timestamp))
    ) {
        return {
            valid: false,
            message: 'A valid timestamp is required'
        };
    }

    if (
        !telemetryData.data ||
        typeof telemetryData.data !== 'object' ||
        Array.isArray(telemetryData.data)
    ) {
        return {
            valid: false,
            message: 'Event data must be an object'
        };
    }

    // Event-specific validation
    switch (telemetryData.eventType) {

        case 'ApiRequest': {

            const data = telemetryData.data;

            if (
                typeof data.method !== 'string' ||
                data.method.trim() === ''
            ) {
                return {
                    valid: false,
                    message: 'HTTP method is required'
                };
            }

            if (
                typeof data.endpoint !== 'string' ||
                data.endpoint.trim() === ''
            ) {
                return {
                    valid: false,
                    message: 'Endpoint is required'
                };
            }

            if (
                !Number.isInteger(data.statusCode) ||
                data.statusCode < 100 ||
                data.statusCode > 599
            ) {
                return {
                    valid: false,
                    message: 'A valid HTTP status code is required'
                };
            }

            if (
                typeof data.durationMs !== 'number' ||
                !Number.isFinite(data.durationMs) ||
                data.durationMs < 0
            ) {
                return {
                    valid: false,
                    message: 'A valid durationMs value is required'
                };
            }

            break;
        }
    }

    return {
        valid: true
    };
}

module.exports = {
    validateTelemetry
};
