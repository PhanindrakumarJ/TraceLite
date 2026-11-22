
function errorHandler(err, req, res, next) {

    // If response headers have already been sent,
    // delegate to Express's default error handler.
    if (res.headersSent) {
        return next(err);
    }

    const statusCode =
        Number.isInteger(err.statusCode) &&
        err.statusCode >= 400 &&
        err.statusCode <= 599
            ? err.statusCode
            : 500;

    // Log the actual exception internally
    console.error({
        requestId: req.requestId,
        message: err.message,
        stack: err.stack
    });

    // Avoid exposing internal errors to clients
    const response = {
        status: 'error',
        message: statusCode >= 500
            ? 'Internal server error'
            : err.message,
        requestId: req.requestId
    };

    if (process.env.NODE_ENV === 'development') {
        response.stack = err.stack;
    }

    res.status(statusCode).json(response);
}

module.exports = errorHandler;
