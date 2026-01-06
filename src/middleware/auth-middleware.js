const jwt = require(`jsonwebtoken`);
const { apperror } = require(`../utils/error`);
const { StatusCodes } = require(`http-status-codes`);

async function authmiddleware(req,res,next) {
   try {
     const authheader = req.headers.authorization;
     if(!authheader || !authheader.startsWith("Bearer ")){
        throw new apperror(`unauthorised`,StatusCodes.UNAUTHORIZED);
     }
 
     const token = authheader.split(" ")[1];
 
     const decoded = jwt.verify(token,process.env.JWT_SECRET);
 
     req.user = decoded;
 
     next();
   } catch (error) {
    next(error);
   }
}

module.exports = {
    authmiddleware
};