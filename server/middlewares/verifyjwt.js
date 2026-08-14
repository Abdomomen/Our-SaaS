import { verifyToken } from "../utils/jwt";

import { AppError } from "./errors";

function verifyJwt(roles){
    return (req, res, next)=>{
        const token = req.cookies.token;
        if(!token){
            return next(new AppError("Unauthorized", 401));
        }
        const decoded = verifyToken(token);
        if(!decoded){
            return next(new AppError("Unauthorized", 401));
        }
        if(roles && !roles.includes(decoded.role)){
            return next(new AppError("Unauthorized", 401));
        }
        req.user = decoded;
        next();
    }
}

export default verifyJwt