const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'CartItem',
    tableName: 'CartItem',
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
        qty: {
            type: 'int',
            default: 1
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
