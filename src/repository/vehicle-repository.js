const {Vehicle} = require("../models");
const crudRepository = require(`./crud-repository`);

class VehicleRepository extends crudRepository{
    constructor(){
        super(Vehicle)
    }
};

module.exports = VehicleRepository;