import jwt from "jsonwebtoken";
const authMiddleware = (req, res, next) => {
    let token = req.cookies?.token;

    if (!token && req.headers.cookie) {
        const match = req.headers.cookie
            .split(";")
            .map((c) => c.trim())
            .find((c) => c.startsWith("token="));
        if (match) {
            token = decodeURIComponent(match.slice("token=".length));
        }
    }

    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
        token = req.headers.authorization.slice(7);
    }

    if (!token) {
        return res.status(401).json({
            message: "please login first",
        });
    }

    try{
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user=decoded;
        next();
    }catch(error){
        res.status(401).json({
            message:"invalid token"
        });
    }
};

export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied: insufficient permissions",
            });
        }
        next();
    };
};

export default authMiddleware;

