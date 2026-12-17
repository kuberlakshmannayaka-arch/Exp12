const jwt = require('jsonwebtoken');
const SECRET_KEY = 'mySecretKeyVVCE';
function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({
            message: 'Access denied. Token missing.'
        });
    }
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        //Stores the decoded user information in request object and can access it by req.user
        next();
    } catch (error) {
        res.status(403).json({
            message: 'Invalid or expired token'
        });
    }
}
module.exports = authMiddleware;