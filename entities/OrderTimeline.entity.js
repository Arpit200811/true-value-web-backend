const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'OrderTimeline',
    tableName: 'OrderTimeline',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        orderId: {
            type: 'int'
        },
        status: {
            type: 'varchar'
        },
        description: {
            type: 'text'
        },
        timestamp: {
            type: 'datetime',
            createDate: true
        }
    },
    relations: {
        order: {
            type: 'many-to-one',
            target: 'Order',
            joinColumn: { name: 'orderId' },
            onDelete: 'CASCADE'
        }
    }
});
