const { AppDataSource } = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// Helper to get repositories
const getUserRepo = () => AppDataSource.getRepository('User');
const getAddressRepo = () => AppDataSource.getRepository('UserAddress');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const userRepo = getUserRepo();

        const userExists = await userRepo.findOne({
            where: { email },
        });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = userRepo.create({
            name: fullName,
            email,
            password: hashedPassword,
        });

        await userRepo.save(user);

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                token: generateToken(user.id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userRepo = getUserRepo();

        const user = await userRepo.findOne({
            where: { email },
        });

        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                token: generateToken(user.id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const userRepo = getUserRepo();
        const addressRepo = getAddressRepo();

        const user = await userRepo.findOne({
            where: { id: req.user.id },
        });

        if (user) {
            // Get addresses separately
            const addresses = await addressRepo.find({
                where: { userId: user.id },
            });

            const { password, ...userWithoutPassword } = user;
            res.json({ ...userWithoutPassword, addresses });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const userRepo = getUserRepo();

        const user = await userRepo.findOne({
            where: { id: req.user.id },
        });

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.phone = req.body.phone || user.phone;
            user.avatar = req.body.avatar || user.avatar;

            if (req.body.password) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(req.body.password, salt);
            }

            const updatedUser = await userRepo.save(user);

            res.json({
                _id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                avatar: updatedUser.avatar,
                role: updatedUser.role,
                token: generateToken(updatedUser.id),
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update/Add addresses
// @route   PUT /api/auth/addresses
// @access  Private
const updateUserAddresses = async (req, res) => {
    try {
        const { addresses } = req.body;
        const addressRepo = getAddressRepo();

        // Use transaction to delete old and create new addresses
        await AppDataSource.manager.transaction(async (manager) => {
            // Delete existing addresses
            await manager.delete('UserAddress', { userId: req.user.id });

            // Create new addresses
            const newAddresses = addresses.map(addr =>
                manager.create('UserAddress', {
                    userId: req.user.id,
                    name: addr.name,
                    address: addr.address,
                    city: addr.city,
                    state: addr.state,
                    zipCode: addr.zipCode,
                    country: addr.country || 'India',
                    isDefault: addr.isDefault || false,
                })
            );

            await manager.save(newAddresses);
        });

        const updatedAddresses = await addressRepo.find({
            where: { userId: req.user.id },
        });

        res.json({ success: true, addresses: updatedAddresses });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
    updateUserAddresses,
};
