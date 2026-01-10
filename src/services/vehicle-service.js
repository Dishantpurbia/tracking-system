const { StatusCodes } = require("http-status-codes");
const { VehicleRepository } = require(`../repository`);
const { apperror } = require("../utils/error");

const vehicleRepository = new VehicleRepository();

async function createVehicle(data) {
   try {
     const newvehicle = await vehicleRepository.create(data);
     return newvehicle;
   } catch (error) {
    throw error;
   }
};

async function getallvehicle(data) {
    try {
        const allvehicle = await vehicleRepository.findAll(data);
        if(allvehicle.length === 0){
            throw new apperror(`There is no data in side the database`,StatusCodes.NOT_FOUND);
        }
        return allvehicle;
    } catch (error) {
        if(error instanceof apperror){
            throw error;
        }
        throw new apperror(`There is something wrong to get data of all vehicle`,StatusCodes.INTERNAL_SERVER_ERROR);
    }
};

async function getonevehicle(id) {
    try {
        const onevehicle = await vehicleRepository.findById(id);
        if(!onevehicle){
            throw new apperror(`The vehicle you want is not present inside`,StatusCodes.NOT_FOUND);
        }
        return onevehicle;
    } catch (error) {
        if(error instanceof apperror){
            throw error;
        }
        throw new apperror(`There is something wronge to get data of given bus number`,StatusCodes.INTERNAL_SERVER_ERROR);
    }
};

async function updatevehicle(id,data) {
    try {
        const updatedvehicle = await vehicleRepository.update(id,data);
        return updatedvehicle;
    } catch (error) {
        if(error.statusCode === StatusCodes.NOT_FOUND){
            throw new apperror(`The vehicle you want to update is not present`,error.statusCode);
        }
       throw new apperror(`The id you are giving is in wrong form`,error.statusCode);
    }
};

async function deletevehicle(id) {
    try {
        const deletedvehicle = await vehicleRepository.destroy(id);
        return deletedvehicle;
    } catch (error) {
        if(error.statusCode === StatusCodes.NOT_FOUND){
            throw new apperror(`The vehicle you want to delete is not present`,error.statusCode);
        }
        throw new apperror(`The id you are giving is in wrong form`,error.statusCode);
    }
};


module.exports = {
    createVehicle,
    getallvehicle,
    getonevehicle,
    updatevehicle,
    deletevehicle
}