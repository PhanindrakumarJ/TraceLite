
const db = require('../config/database');

async function insertTelemetry(telemetryData) {

    const query = `
        INSERT INTO TelemetryEvents
        (
            Application,
            EventType,
            Timestamp,
            RequestId,
            Data,
            ReceivedAt
        )
        VALUES (?, ?, ?, ?, ?, ?)
        RETURNING Id
    `;

    const result = await db.execute({
        sql: query,
        args: [
            telemetryData.application,
            telemetryData.eventType,
            telemetryData.timestamp,
            telemetryData.requestId || null,
            JSON.stringify(telemetryData.data),
            new Date().toISOString()
        ]
    });

    return {
        id: result.rows[0].Id
    };
}

module.exports = {
    insertTelemetry
};
