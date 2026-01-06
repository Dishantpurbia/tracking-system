class apperror extends Error {
    constructor( message, statusCode){
        super(message)
        this.statusCode = statusCode;
        this.explanation = message;
        this.isOperational = true;
    }
};

module.exports = apperror;