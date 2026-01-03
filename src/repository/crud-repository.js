const { StatusCodes } = require("http-status-codes");
const { apperror } = require("../utils/error");

class crudRepository{
    constructor(model){
        this.model = model
    }

    async create(data) {
        const response = await this.model.create(data);
        return response;
    };
    
    async findAll(filter = {}){
        const response = await this.model.find(filter);
        return response;
    };

    async findOne(filter){
        const response = await this.model.findOne(filter);
        if(!response){
            throw new apperror(`Data not found`,StatusCodes.NOT_FOUND);
        }
        return response;
    };

    async findById(id){
        const response = await this.model.findById(id);
        return response;
    };

    async destroy(id){
        const response = await this.model.findByIdAndDelete(id);
        if(!response){
            throw new apperror(`Data not found`,StatusCodes.NOT_FOUND);
        }
        return response;
    };

    async update(id,data){
        const response = await this.model.findByIdAndUpdate(id,data,{new: true});
        if(!response){
            throw new apperror(`Data not found`,StatusCodes.NOT_FOUND);
        }
        return response;
    };
};

module.exports = crudRepository;