import jwt from "jsonwebtoken";

export const userAuthorization = (roles) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({message:"No token provided"});
      }
        const token = authHeader.split(" ")[1];
        //console.log(token);

        //verify the token and store result in a variable
        const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
        
        //role checking
        //console.log(roles);
        if(roles.length && !roles.includes(decoded.userRole)){
          
          return res.status(403).json({message:"Forbidden: Role not allowed"});
        }
        console.log('role',decoded.userRole);
        //attach to req
        
        req.userId = decoded.userId;
        console.log('user_id',req.userId);
        next();
      
    } catch (error) {
      return res.status(403).json({ message: "Invalid or expired token",error:error.message });
    }
  };
};
