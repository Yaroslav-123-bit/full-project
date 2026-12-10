function checkArticleAccess(req, res, next) {
    const authHeader = req.headers.authorization;
  
    if (!authHeader) {
      return res
        .status(403)
        .send("Access denied. You do not have permission to access articles.");
    }
  
    next();
  }
  
  export default checkArticleAccess;