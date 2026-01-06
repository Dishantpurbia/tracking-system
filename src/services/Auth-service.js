const bcrypt = require(`bcrypt`);
const jwt = require(`jsonwebtoken`);
const { StatusCodes } = require("http-status-codes");
const { UserRepository } = require(`../repository`); 
const { apperror } = require("../utils/error");

const userRepository = new UserRepository();

async function register(data) {
    try {
        const user = await userRepository.create(data);
        return user;
    } catch (error) {
        throw error;
    }
};

async function login(data) {
    const {email ,password} = data;

    const alreadyuser = await userRepository.findByEmail(email);
    if(!alreadyuser){
        throw new apperror(`Invalid email`,StatusCodes.UNAUTHORIZED);
    } 

    const ispassword = await bcrypt.compare(password,alreadyuser.password);
    if(!ispassword){
        throw new apperror(`Invalid password`,StatusCodes.UNAUTHORIZED);
    }

    const token = jwt.sign({
        id: alreadyuser.id,
        email: alreadyuser.email
    },
    process.env.JWT_SECRET,
    {expiresIn: "1d"}
    );

    return {
        alreadyuser:{
            id: alreadyuser.id,
            name: alreadyuser.name,
            email: alreadyuser.email
        },
        token
    }
};

module.exports = {
    register,
    login
};