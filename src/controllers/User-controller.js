const { UserService } = require(`../services`);
const { StatusCodes } = require(`http-status-codes`);
const { successresponse, errorresponse } = require(`../utils/common`);

async function createuser(req,res) {
    try {
        const newuser = await UserService.createuser({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role,
            phone: req.body.phone
        });
        successresponse.data = newuser;
        return res.status(StatusCodes.CREATED)
        .json(successresponse);        
    } catch (error) {
        errorresponse.error = error.message;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

async function getalluser(req,res) {
    try {
        const alluser = await UserService.getalluser();
        successresponse.data = alluser;
        return res.status(StatusCodes.OK)
        .json(successresponse)
    } catch (error) {
        errorresponse.error = error.message;
        return res.status( error.statusCode ||StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

async function getone(req,res) {
    try {
        const oneuser = await UserService.getone({
            name:req.params.name
        });
        successresponse.data = oneuser;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        errorresponse.error = error.message;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

async function updateuser(req,res) {
    try {
        const updateduser = await UserService.updateuser(req.params.id,{
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role,
            phone: req.body.phone
        })
        successresponse.data = updateduser;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        errorresponse.error = error.message;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

async function deleteduser(req,res) {
    try {
        const deleteduser = await UserService.deleteduser(req.params.id);
        successresponse.data = deleteduser;
        return res.status(StatusCodes.OK)
        .json(successresponse);
    } catch (error) {
        errorresponse.error = error.message;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
        .json(errorresponse);
    }
};

module.exports = {
    createuser,
    getalluser,
    getone,
    updateuser,
    deleteduser
}