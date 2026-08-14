import jwt from "jsonwebtoken";


function generateToken(payload){
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
}

function verifyToken(token){
    return jwt.verify(token, process.env.JWT_SECRET);
}

function generateRefreshToken(payload){
    return jwt.sign(payload, process.env.JWT_REFRESH, { expiresIn: "7d" });
}

function verifyRefreshToken(token){
    return jwt.verify(token, process.env.JWT_REFRESH);
}

export { generateToken, verifyToken, generateRefreshToken, verifyRefreshToken };