
const telemetryService = require('../services/telemetryService');

async function receiveTelemetry(req, res, next) {

    try {

        const telemetryData = req.body;

        const result = await telemetryService.processTelemetry(telemetryData);

        res.status(202).json({
            status: 'success',
            message: 'Telemetry received successfully',
            data: result
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    receiveTelemetry
};
