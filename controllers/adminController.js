const { AppDataSource } = require('../config/database');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorHandler');

// Helper to get repositories
const getUserRepo = () => AppDataSource.getRepository('User');
const getProductRepo = () => AppDataSource.getRepository('Product');
const getOrderRepo = () => AppDataSource.getRepository('Order');
const getVendorRepo = () => AppDataSource.getRepository('Vendor');

// @desc    Get dashboard analytics
// @route   GET /api/admin/analytics
// @access  Private (Admin)
exports.getAnalytics = asyncHandler(async (req, res, next) => {
    const userRepo = getUserRepo();
    const productRepo = getProductRepo();
    const orderRepo = getOrderRepo();

    const [totalUsers, totalProducts, totalOrders] = await Promise.all([
        userRepo.count(),
        productRepo.count(),
        orderRepo.count()
    ]);

    // Get revenue data using query builder
    const revenueData = await orderRepo
        .createQueryBuilder('order')
        .select('SUM(order.totalPrice)', 'totalRevenue')
        .addSelect('SUM(order.totalCommission)', 'totalCommission')
        .where('order.isPaid = :isPaid', { isPaid: true })
        .getRawOne();

    res.status(200).json({
        success: true,
        data: {
            users: totalUsers,
            products: totalProducts,
            orders: totalOrders,
            revenue: parseFloat(revenueData.totalRevenue || 0),
            commission: parseFloat(revenueData.totalCommission || 0)
        }
    });
});

// @desc    Manage Vendors (Approve/Reject)
// @route   PUT /api/admin/vendors/:id/status
// @access  Private (Admin)
exports.updateVendorStatus = asyncHandler(async (req, res, next) => {
    const { status } = req.body;
    const vendorId = parseInt(req.params.id);

    const vendorRepo = getVendorRepo();
    const vendor = await vendorRepo.findOne({ where: { id: vendorId } });

    if (!vendor) {
        return next(new ErrorResponse('Vendor not found', 404));
    }

    const updatedVendor = await AppDataSource.manager.transaction(async (manager) => {
        vendor.status = status;
        const v = await manager.save(vendor);

        if (status === 'active') {
            await manager.update('User', { id: v.userId }, { role: 'vendor' });
        }

        return v;
    });

    res.status(200).json({
        success: true,
        data: updatedVendor
    });
});

// @desc    Block/Unblock User
// @route   PUT /api/admin/users/:id/block
// @access  Private (Admin)
exports.blockUser = asyncHandler(async (req, res, next) => {
    const { isBlocked } = req.body;
    const userId = parseInt(req.params.id);

    const userRepo = getUserRepo();
    await userRepo.update({ id: userId }, { isBlocked });

    res.status(200).json({
        success: true,
        message: `User ${isBlocked ? 'blocked' : 'unblocked'} successfully`
    });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getAllUsers = asyncHandler(async (req, res, next) => {
    const userRepo = getUserRepo();

    const users = await userRepo.find({
        order: { createdAt: 'DESC' },
        take: 100
    });

    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
});

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private (Admin)
exports.getAllOrders = asyncHandler(async (req, res, next) => {
    const orderRepo = getOrderRepo();

    const orders = await orderRepo.find({
        relations: ['user', 'orderItems'],
        order: { createdAt: 'DESC' },
        take: 100
    });

    res.status(200).json({
        success: true,
        count: orders.length,
        data: orders
    });
});
