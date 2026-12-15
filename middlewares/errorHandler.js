function errorHandler(err, req, res, next) {
    res.status(500).json({
        error: 'Internal Server Error',                 //titolo generale
        message: err.message,                           //spiegazione dettagliata
    });
}

export default errorHandler;