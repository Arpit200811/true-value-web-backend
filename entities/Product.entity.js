const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Product',
    tableName: 'Product',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        name: {
            type: 'varchar',
            length: 255
        },
        slug: {
            type: 'varchar',
            unique: true
        },
        sku: {
            type: 'varchar',
            unique: true
        },
        description: {
            type: 'text'
        },
        price: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        discountPrice: {
            type: 'float',
            precision: 10,
            scale: 2,
            nullable: true
        },
        salePrice: {
            type: 'float',
            precision: 10,
            scale: 2,
            nullable: true
        },
        saleEndDate: {
            type: 'datetime',
            nullable: true
        },
        images: {
            type: 'simple-array',
            nullable: true
        },
        categoryId: {
            type: 'int'
        },
        vendorId: {
            type: 'int'
        },
        stock: {
            type: 'int',
            default: 0
        },
        isActive: {
            type: 'boolean',
            default: true
        },
        rating: {
            type: 'float',
            precision: 3,
            scale: 2,
            default: 0
        },
        numReviews: {
            type: 'int',
            default: 0
        },
        tags: {
            type: 'simple-array',
            nullable: true
        },
        metaTitle: {
            type: 'varchar',
            nullable: true
        },
        metaDescription: {
            type: 'text',
            nullable: true
        },
        metaKeywords: {
            type: 'simple-array',
            nullable: true
        },
        commissionRate: {
            type: 'float',
            precision: 5,
            scale: 2,
            nullable: true
        },
        createdAt: {
            type: 'datetime',
            createDate: true
        },
        updatedAt: {
            type: 'datetime',
            updateDate: true
        }
    },
    relations: {
        category: {
            type: 'many-to-one',
            target: 'Category',
            joinColumn: { name: 'categoryId' }
        },
        vendor: {
            type: 'many-to-one',
            target: 'Vendor',
            joinColumn: { name: 'vendorId' }
        },
        variants: {
            type: 'one-to-many',
            target: 'ProductVariant',
            inverseSide: 'product',
            cascade: true
        },
        reviews: {
            type: 'one-to-many',
            target: 'Review',
            inverseSide: 'product'
        },
        wishlistItems: {
            type: 'one-to-many',
            target: 'WishlistItem',
            inverseSide: 'product'
        },
        cartItems: {
            type: 'one-to-many',
            target: 'CartItem',
            inverseSide: 'product'
        },
        orderItems: {
            type: 'one-to-many',
            target: 'OrderItem',
            inverseSide: 'product'
        }
    },
    indices: [
        { columns: ['categoryId', 'isActive'] },
        { columns: ['price'] },
        { columns: ['name'] }
    ]
});
