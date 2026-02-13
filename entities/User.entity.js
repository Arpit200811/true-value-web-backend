const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'User',
    tableName: 'User',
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
        email: {
            type: 'varchar',
            length: 255,
            unique: true
        },
        password: {
            type: 'varchar',
            length: 255
        },
        phone: {
            type: 'varchar',
            length: 20,
            nullable: true
        },
        avatar: {
            type: 'varchar',
            nullable: true
        },
        role: {
            type: 'simple-enum',
            enum: ['user', 'admin', 'vendor'],
            default: 'user'
        },
        isBlocked: {
            type: 'boolean',
            default: false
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
        vendor: {
            type: 'one-to-one',
            target: 'Vendor',
            inverseSide: 'user',
            cascade: true
        },
        addresses: {
            type: 'one-to-many',
            target: 'UserAddress',
            inverseSide: 'user',
            cascade: true
        },
        orders: {
            type: 'one-to-many',
            target: 'Order',
            inverseSide: 'user'
        },
        reviews: {
            type: 'one-to-many',
            target: 'Review',
            inverseSide: 'user'
        },
        wishlistItems: {
            type: 'one-to-many',
            target: 'WishlistItem',
            inverseSide: 'user'
        },
        cartItems: {
            type: 'one-to-many',
            target: 'CartItem',
            inverseSide: 'user'
        }
    },
    indices: [
        { columns: ['email'], unique: true }
    ]
});
