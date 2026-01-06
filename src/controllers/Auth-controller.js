const { StatusCodes } = require("http-status-codes");
const { Authservice } = require(`../services`);
const { successresponse } = require("../utils/common");

async function register(req,res,next) {
    try {
        const user = await Authservice.register(req.body);
        successresponse.data = user;
        return res.status(StatusCodes.CREATED)
        .json(successresponse);
    } catch (error) {
        next(error);
    }
};

async function login(req,res,next) {
    try {
        const alreadyuser = await Authservice.login(req.body);
        successresponse.message = `Successfuly Login`;
        successresponse.data = alreadyuser;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    register,
    login
}