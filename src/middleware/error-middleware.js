const { StatusCodes } = require("http-status-codes");
const { success } = require("../utils/common/success-response");

async function globalErrorHandler(err,req,res,next) {

    let message = `something went wronge`;
    let error = err.message;
    let statuscode = StatusCodes.INTERNAL_SERVER_ERROR;

    if(err.isOptional){
        return res.status(err.statuscode)
        .json({
            success: false,
            message: err.message,
            error: `opretinal error`
        });
    }

    if(err.name === "ValidationError"){
        const field = Object.keys(err.errors)[0];
        statuscode = StatusCodes.BAD_REQUEST;
        message = `${field} is required`;
        error = `validation error`;
    }

    if(err.code === 11000){
        const field = Object.keys(err.keyValue)[0];
        statuscode = StatusCodes.CONFLICT;
        message = `${field} is already present`;
        error = `mongodb server error`;
    };

    return res.status(statuscode)
    .json({
        success: false,
        message: message,
        error: error
    })
};

module.exports = {
    globalErrorHandler
}