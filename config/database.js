require('reflect-metadata');
const { DataSource } = require('typeorm');
const path = require('path');

// Import all entities
const UserEntity = require('../entities/User.entity');
const VendorEntity = require('../entities/Vendor.entity');
const CategoryEntity = require('../entities/Category.entity');
const ProductEntity = require('../entities/Product.entity');
const ProductVariantEntity = require('../entities/ProductVariant.entity');
const OrderEntity = require('../entities/Order.entity');
const OrderItemEntity = require('../entities/OrderItem.entity');
const OrderTimelineEntity = require('../entities/OrderTimeline.entity');
const PaymentEntity = require('../entities/Payment.entity');
const UserAddressEntity = require('../entities/UserAddress.entity');
const ReviewEntity = require('../entities/Review.entity');
const WishlistItemEntity = require('../entities/WishlistItem.entity');
const CartItemEntity = require('../entities/CartItem.entity');
const PayoutEntity = require('../entities/Payout.entity');
const ReturnEntity = require('../entities/Return.entity');
const CouponEntity = require('../entities/Coupon.entity');

const AppDataSource = new DataSource({
    type: 'sqlite',
    database: 'database.sqlite', // Local file-based DB
    synchronize: true, // Always auto-create tables in dev/local
    logging: process.env.NODE_ENV === 'development',
    entities: [
        UserEntity,
        VendorEntity,
        CategoryEntity,
        ProductEntity,
        ProductVariantEntity,
        OrderEntity,
        OrderItemEntity,
        OrderTimelineEntity,
        PaymentEntity,
        UserAddressEntity,
        ReviewEntity,
        WishlistItemEntity,
        CartItemEntity,
        PayoutEntity,
        ReturnEntity,
        CouponEntity
    ],
    // migrations: [path.join(__dirname, '../migrations/*.js')],
    subscribers: [],
});

module.exports = { AppDataSource };
