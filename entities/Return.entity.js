const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Return',
    tableName: 'Return',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        orderId: {
            type: 'int'
        },
        userId: {
            type: 'int'
        },
        reason: {
            type: 'varchar'
        },
        status: {
            type: 'varchar',
            default: 'Pending'
        },
        refundId: {
            type: 'varchar',
            nullable: true
        },
        refundAmount: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        adminNotes: {
            type: 'text',
            nullable: true
        },
        vendorNotes: {
            type: 'text',
            nullable: true
        },
        images: {
            type: 'simple-array',
            nullable: true
        },
        items: {
            type: 'simple-json',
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
        order: {
            type: 'many-to-one',
            target: 'Order',
            joinColumn: { name: 'orderId' }
        },
        user: {
            type: 'many-to-one',
            target: 'User',
            joinColumn: { name: 'userId' }
        }
    }
});
