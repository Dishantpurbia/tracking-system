const { StatusCodes } = require("http-status-codes");
const { VehicleService } = require(`../services`);
const { successresponse, errorresponse } = require("../utils/common");
const { deletevehicle } = require("../services/vehicle-service");

async function createVehicle(req,res,next) {
    try {
        const newvehicle = await VehicleService.createVehicle({
            number: req.body.number,
            type: req.body.type,
            capacity: req.body.capacity,
            isActive: req.body.isActive,
            createdBy: req.user.id
        });
        successresponse.data = newvehicle;
        successresponse.message = `Successfuly created new vehicle`;
        return res.status(StatusCodes.CREATED)
        .json(successresponse);
    } catch (error) {
        next(error);
    }
};

async function getallvehicle(req,res) {
    try {
        const allvehicle = await VehicleService.getallvehicle();
        successresponse.data = allvehicle;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        errorresponse.message = error.message;
        errorresponse.error = error;
        return res.status(error.statusCode  || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    };
};

async function getonevehicle(req,res) {
    try {
        const updatedvehicle = await VehicleService.getonevehicle(req.params.id);
        successresponse.data = updatedvehicle;
        return res.status(StatusCodes.OK)
        .json(successresponse)
    } catch (error) {
        errorresponse.message = error.message;
        errorresponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    };
};

async function updatevehicle(req,res) {
    try {
        const updateduser = await VehicleService.updatevehicle(req.params.id,
        {
         capacity: req.body.capacity,
         isActive: req.body.isActive,    
        });
        successresponse.data = updateduser;
        successresponse.message = `Vehicle have been updated for give vehicle number`;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        errorresponse.message = error.message;
        errorresponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

async function destroyvehicle(req,res) {
    try {
        const deletedvehicle = await VehicleService.deletevehicle(req.params.id);
        successresponse.data = deletedvehicle;
        successresponse.message = `Vehicle successfuly deleted`;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        errorresponse.message = error.message;
        errorresponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

module.exports = {
    createVehicle,
    getallvehicle,
    getonevehicle,
    updatevehicle,
    destroyvehicle
};