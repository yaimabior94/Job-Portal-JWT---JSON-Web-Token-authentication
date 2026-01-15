import jwt from 'jsonwebtoken';

const SECRET_KEY = 'your_secret_key'; // In production, use environment variable

export const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(403).json({ message: 'No token provided' });
    }

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    });
};

export const verifyAdmin = (req, res, next) => {
    if (req.userRole !== 'admin') {
        return res.status(403).json({ message: 'Require Admin Role' });
    }
    next();
};

export const verifyMember = (req, res, next) => {
    if (req.userRole !== 'member') {
        return res.status(403).json({ message: 'Require Member Role' });
    }
    next();
};
