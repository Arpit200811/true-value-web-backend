const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Review',
    tableName: 'Review',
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
        rating: {
            type: 'int'
        },
        comment: {
            type: 'text',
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
        user: {
            type: 'many-to-one',
            target: 'User',
            joinColumn: { name: 'userId' }
        },
        product: {
            type: 'many-to-one',
            target: 'Product',
            joinColumn: { name: 'productId' }
        }
    },
    uniques: [
        { columns: ['userId', 'productId'] }
    ]
});
