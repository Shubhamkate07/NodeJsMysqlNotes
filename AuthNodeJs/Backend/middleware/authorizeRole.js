export const authorizeRole = (...allowedRoles) => {

  return (req, res, next) => {
    console.log(allowedRoles);
    console.log('req.user.role',req.user.role);
    
    
    if (!req.user) return res.status(401).json({ msg: "Not authenticated" });

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Access denied: insufficient permissions" });
    }

    next();
  };
};
