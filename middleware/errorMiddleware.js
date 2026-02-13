const ErrorResponse = require('../utils/errorHandler');

const errorHandler = (err, req, res, next) => {
    let error = { ...err };

    error.message = err.message;

    // Log to console for dev
    console.error(err.stack);

    // TypeORM/Postgres Duplicate Key Error
    if (err.code === '23505') {
        const message = 'Duplicate field value entered';
        error = new ErrorResponse(message, 400);
    }

    // TypeORM Entity Not Found
    if (err.name === 'EntityNotFoundError') {
        const message = 'Resource not found';
        error = new ErrorResponse(message, 404);
    }

    // TypeORM Query Failed (General)
    if (err.name === 'QueryFailedError') {
        // Handle specific query errors if needed, otherwise generic 400
        if (!error.message) error.message = 'Database query failed';
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Server Error'
    });
};

module.exports = errorHandler;
