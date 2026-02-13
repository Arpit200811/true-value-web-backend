const express = require('express');
const {
    getAnalytics,
    updateVendorStatus,
    blockUser,
    getAllUsers,
    getAllOrders
} = require('../controllers/adminController');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// All routes are protected and admin only
router.use(protect);
router.use(authorize('admin'));

router.get('/analytics', getAnalytics);
router.get('/users', getAllUsers);
router.get('/orders', getAllOrders);
router.put('/vendors/:id/status', updateVendorStatus);
router.put('/users/:id/block', blockUser);

module.exports = router;
