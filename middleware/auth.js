// SafeHer — Auth Middleware (Firebase Token Verification)
const { authAdmin } = require('../config/firebase');

async function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No authentication token provided' });
    }

    const token = authHeader.split('Bearer ')[1];

    try {
        const decodedToken = await authAdmin.verifyIdToken(token);
        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email,
        };
        next();
    } catch (error) {
        console.error('Token verification failed:', error.message);
        // For development, allow requests with a fallback
        if (process.env.NODE_ENV === 'development') {
            req.user = { uid: 'dev-user', email: 'dev@safeher.app' };
            return next();
        }
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

module.exports = { verifyToken };
