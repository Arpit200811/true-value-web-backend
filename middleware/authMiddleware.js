const jwt = require('jsonwebtoken');
const { AppDataSource } = require('../config/database');

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const userRepo = AppDataSource.getRepository('User');
            const user = await userRepo.findOne({
                where: { id: decoded.id },
                relations: ['vendor']
            });

            if (!user) {
                return res.status(401).json({ message: 'User not found' });
            }

            // Remove password and attach to req
            const { password, ...userWithoutPassword } = user;
            req.user = userWithoutPassword;

            // If user is a vendor, attach vendorId
            if (user.vendor) {
                req.user.vendorId = user.vendor.id;
            }

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };
