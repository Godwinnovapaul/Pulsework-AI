const roleMiddleware = (...requiredRole) => {
    return (req,res,next)=>{
        if(!allowedRoles.include(req.user.role)){
            return res.status(403).json({message:"Access denied"});
        }
        next();
    };
};
export default roleMiddleware;
