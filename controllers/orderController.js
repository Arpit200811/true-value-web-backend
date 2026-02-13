const { AppDataSource } = require('../config/database');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorHandler');

// Helper to get repositories
const getOrderRepo = () => AppDataSource.getRepository('Order');
const getProductRepo = () => AppDataSource.getRepository('Product');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = asyncHandler(async (req, res, next) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        taxPrice,
        shippingPrice,
        totalPrice,
        billingDetails,
        dimensions
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        return next(new ErrorResponse('No order items', 400));
    }

    const productRepo = getProductRepo();

    // Process order items with vendor commissions
    const processedItems = await Promise.all(orderItems.map(async (item) => {
        const product = await productRepo.findOne({
            where: { id: item.product },
            relations: ['vendor']
        });

        if (!product) {
            throw new Error(`Product ${item.product} not found`);
        }

        const commissionRate = product.commissionRate ?? product.vendor.commissionRate;
        const subtotal = item.price * item.qty;
        const commission = (subtotal * commissionRate) / 100;
        const netAmount = subtotal - commission;

        return {
            productId: item.product,
            vendorId: product.vendorId,
            variantId: item.variant || null,
            name: item.name,
            qty: item.qty,
            image: item.image,
            price: item.price,
            commission,
            subtotal,
            netAmount
        };
    }));

    const totalCommission = processedItems.reduce((acc, item) => acc + item.commission, 0);

    // Create Order with nested OrderItems in a transaction
    const order = await AppDataSource.manager.transaction(async (manager) => {
        const newOrder = manager.create('Order', {
            userId: req.user.id,
            name: billingDetails?.name || req.user.name,
            email: billingDetails?.email || req.user.email,
            phone: billingDetails?.phone || req.user.phone || '',
            address: shippingAddress.address,
            city: shippingAddress.city,
            postalCode: shippingAddress.postalCode,
            state: shippingAddress.state,
            country: shippingAddress.country || 'India',
            paymentMethod,
            taxPrice,
            shippingPrice,
            totalPrice,
            totalCommission,
            length: dimensions?.length || 0.5,
            width: dimensions?.width || 0.5,
            height: dimensions?.height || 0.5,
            weight: dimensions?.weight || 0.5,
        });

        const savedOrder = await manager.save(newOrder);

        // Create order items
        const orderItemsEntities = processedItems.map(item =>
            manager.create('OrderItem', {
                orderId: savedOrder.id,
                ...item
            })
        );
        await manager.save(orderItemsEntities);

        // Create timeline entry
        const timelineEntry = manager.create('OrderTimeline', {
            orderId: savedOrder.id,
            status: 'Pending',
            description: 'Order placed and awaiting payment'
        });
        await manager.save(timelineEntry);

        return savedOrder;
    });

    // Fetch complete order with relations
    const orderRepo = getOrderRepo();
    const completeOrder = await orderRepo.findOne({
        where: { id: order.id },
        relations: ['orderItems', 'timeline']
    });

    res.status(201).json(completeOrder);
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
exports.getMyOrders = asyncHandler(async (req, res, next) => {
    const orderRepo = getOrderRepo();

    const orders = await orderRepo.find({
        where: { userId: req.user.id },
        relations: ['orderItems', 'timeline'],
        order: { createdAt: 'DESC' }
    });

    res.status(200).json(orders);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = asyncHandler(async (req, res, next) => {
    const orderRepo = getOrderRepo();
    const orderId = parseInt(req.params.id);

    const order = await orderRepo.findOne({
        where: { id: orderId },
        relations: ['user', 'orderItems', 'orderItems.product', 'timeline', 'payment']
    });

    if (!order) {
        return next(new ErrorResponse('Order not found', 404));
    }

    // Authorize: check if user is owner, or vendor of one of the items, or admin
    const isOwner = order.userId === req.user.id;
    const isVendor = order.orderItems.some(item => item.vendorId === req.user.vendorId);
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isVendor && !isAdmin) {
        return next(new ErrorResponse('Not authorized to view this order', 401));
    }

    res.status(200).json(order);
});
