const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'WishlistItem',
    tableName: 'WishlistItem',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        userId: {
            type: 'int'
        },
        productId: {
            type: 'int'
        },
        createdAt: {
            type: 'datetime',
            createDate: true
        }
    },
    relations: {
        user: {
            type: 'many-to-one',
            target: 'User',
            joinColumn: { name: 'userId' },
            onDelete: 'CASCADE'
        },
        product: {
            type: 'many-to-one',
            target: 'Product',
            joinColumn: { name: 'productId' },
            onDelete: 'CASCADE'
        }
    },
    uniques: [
        { columns: ['userId', 'productId'] }
    ]
});
