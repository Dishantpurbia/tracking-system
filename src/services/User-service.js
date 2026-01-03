const { UserRepository } = require(`../repository`);
const { StatusCodes } = require(`http-status-codes`);
const { apperror } = require(`../utils/error`);
const userRepository = new UserRepository();

async function createuser(data) {
    try {
        const newuser = await userRepository.create(data);
        return newuser;
    } catch (error) {
        throw error;   
    }
};

async function getalluser(data){
    try {
        const alluser = await userRepository.findAll(data);
          if(alluser.length === 0){
            throw new apperror(`There is no data inside`,StatusCodes.NOT_FOUND);
        }
        return alluser;
    } catch (error) {
        if(error instanceof apperror){
            throw error;
        }
        throw new apperror(`There is something wrong to get data of all user`,StatusCodes.INTERNAL_SERVER_ERROR);
    }
};

async function getone(filter) {
    try {
        const oneuser = await userRepository.findOne(filter);
        return oneuser;
    } catch (error) {
       if(error.statusCode === StatusCodes.NOT_FOUND){
        throw new apperror(`This name is not present inside the database `,error.statusCode);
       }
        throw new apperror("There is something wronge to get individual user data",StatusCodes.INTERNAL_SERVER_ERROR);
    }
};

async function updateuser(id,data) {
    try {
        const updateduser = await userRepository.update(id,data);
        return updateduser    
    } catch (error) {
       if(error.statusCode === StatusCodes.NOT_FOUND){
        throw new apperror(`Cant update the becouse the id your sending is not present inside the database`,error.statusCode);
       }
        throw new apperror("You are sending incorrect form of id to update the data of user",StatusCodes.INTERNAL_SERVER_ERROR);
    }
};

async function deleteduser(id) {
    try {
        const deleteduser = await userRepository.destroy(id);
        return deleteduser;
    } catch (error) {
        if(error.statusCode === StatusCodes.NOT_FOUND){
            throw new apperror(`Cant delete the user becouse the id you are sending is not present inside the database`,error.statusCode);
        }
        throw new apperror(`You are sending incorrect form of id to delete the data of user`,StatusCodes.INTERNAL_SERVER_ERROR);
    }
};

module.exports = {
    createuser,
    getalluser,
    getone,
    updateuser,
    deleteduser
}